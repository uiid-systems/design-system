/**
 * `pnpm recipes:verify`: proves that `uiid-recipes create` turns an empty
 * directory into a working app, with the real create-next-app and the real
 * npm registry. `verify.ts` is the entry and `verify-browser.ts` holds the
 * Chromium checks; this file holds the steps, which the unit tests drive
 * with stubs, and the child-process helpers.
 *
 * Plain Node with no dependencies, like `add.ts`: Node runs this TypeScript
 * directly by stripping its types.
 *
 * Every child runs from an argument array with no shell, in its own process
 * group so it can be stopped with everything it started, with a timeout, and
 * with an environment cleaned of what identifies the `pnpm run` script. Its output goes to a
 * log file under the verify directory; on failure the last lines are
 * printed. The verify directory is deleted at the start of a run, never at
 * the end, so a failed run can be inspected.
 */
import { type ChildProcess, spawn } from "node:child_process";
import {
  createWriteStream,
  lstatSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:net";
import { delimiter, isAbsolute, join, relative, resolve, sep } from "node:path";

import {
  commandLine,
  describe,
  isRecord,
  q,
  readRecipe,
  workspaceRootOf,
} from "./add.ts";
import { compareRecipe } from "./recipes.ts";

const MINUTE = 60_000;

/** How long each child may run before verify stops it. */
export const TIMEOUTS = {
  create: 15 * MINUTE,
  lint: 5 * MINUTE,
  typegen: 2 * MINUTE,
  tsc: 5 * MINUTE,
  build: 10 * MINUTE,
  /** From `next start` to its first answer. */
  server: MINUTE,
};

/** The address the app is served on. */
export const HOST = "127.0.0.1";

/** The lines of a child's output kept for a failure report. */
const KEEP = 60;

/** Every step, in order. A failure names the step by its number and name. */
export const STEPS = [
  "preflight",
  "clean",
  "create",
  "inspect",
  "lint",
  "typegen",
  "tsc",
  "build",
  "check the starter",
  "add a page",
  "rebuild",
  "check the new page",
];

export type Command = { command: string; args: string[]; cwd: string };
export type Step = Command & { name: string; timeoutMs: number };
export type Exit = {
  code: number | null;
  signal: string | null;
  /** Set when the command could not start, such as `ENOENT`. */
  startError?: string;
};
export type StepResult = Exit & {
  timedOut: boolean;
  /** The last lines the child printed, stdout and stderr together. */
  tail: string[];
  ms: number;
};
export type Server = {
  url: string;
  /** The last lines the server printed. */
  tail: () => string[];
  stop: () => Promise<void>;
};

export type VerifyPaths = {
  repoRoot: string;
  recipesRoot: string;
  /** Deleted and made again at the start of each run. */
  verifyDir: string;
  /** The app `create` makes, inside `verifyDir`. */
  app: string;
};

/** A failure: one sentence, and the lines that show why. */
export class VerifyFailure extends Error {
  readonly details: string[];
  constructor(message: string, details: string[] = [], options?: ErrorOptions) {
    super(message, options);
    this.details = details;
  }
}

// The starter the browser checks expect, from templates/nav.ts. A test in
// verify-app.test.ts fails when the template and these disagree.

/** A sidebar link: its text and its href. */
export type Link = [label: string, href: string];

export const STARTER = {
  links: [
    ["Home", "/"],
    ["Getting Started", "/guides/getting-started"],
    ["Next Steps", "/guides/next-steps"],
  ] as Link[],
  group: "Guides",
  nested: {
    path: "/guides/getting-started",
    label: "Getting Started",
    crumbs: ["Home", "Guides", "Getting Started"],
  },
};

/** The page verify adds to the app it made: one nav.ts entry and one page.tsx. */
export const EXTRA = {
  label: "Release Notes",
  path: "/guides/release-notes",
  crumbs: ["Home", "Guides", "Release Notes"],
  links: [
    ...STARTER.links,
    ["Release Notes", "/guides/release-notes"],
  ] as Link[],
};

/** The starter nav.ts line the new entry goes after: the group's last item. */
const ANCHOR = `{ label: "Next Steps", href: "/guides/next-steps" },`;

/** The new page, built like the starter's pages. */
export const EXTRA_PAGE = `import { Text } from "@uiid/design-system";

export default function ReleaseNotesPage() {
  return (
    <Text render={<h1 />} size={5} weight="semibold">
      ${EXTRA.label}
    </Text>
  );
}
`;

/** `source`, a nav.ts, with the new entry on its own line after `ANCHOR`. */
export function addNavItem(source: string): string {
  const at = source.indexOf(ANCHOR);
  if (at < 0 || source.indexOf(ANCHOR, at + 1) >= 0) {
    throw new VerifyFailure(
      `The app's nav.ts does not hold the line ${ANCHOR} exactly once, so verify cannot add its page after it: make ANCHOR in verify-app.ts match templates/nav.ts.`,
    );
  }
  const indent = source.slice(source.lastIndexOf("\n", at) + 1, at);
  const end = at + ANCHOR.length;
  const entry = `{ label: ${q(EXTRA.label)}, href: ${q(EXTRA.path)} },`;
  return `${source.slice(0, end)}\n${indent}${entry}${source.slice(end)}`;
}

/** Writes the new nav.ts entry and its page into `app`. Returns what it did, one line each. */
export function addExtraPage(app: string): string[] {
  const nav = join(app, "nav.ts");
  writeFileSync(nav, addNavItem(readFileSync(nav, "utf8")));
  const page = join(app, "app", ...EXTRA.path.split("/").filter(Boolean));
  mkdirSync(page, { recursive: true });
  writeFileSync(join(page, "page.tsx"), EXTRA_PAGE, { flag: "wx" });
  return [
    `edited "nav.ts"`,
    `wrote  ${q(relative(app, join(page, "page.tsx")))}`,
  ];
}

const isInside = (path: string, root: string) => {
  const rel = relative(root, resolve(path));
  return !(rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel));
};

/**
 * Refuses a verify directory that is not directly inside the repository, so a
 * mistake in `paths.ts` can never delete anything else, and one whose app the
 * workspace would claim, which `create` would then install with pnpm.
 */
export function checkVerifyDir({ repoRoot, verifyDir, app }: VerifyPaths) {
  const rel = relative(repoRoot, verifyDir);
  if (!rel || rel === ".." || isAbsolute(rel) || rel.includes(sep)) {
    throw new VerifyFailure(
      `${q(verifyDir)} is not a directory directly inside the repository, so verify will not delete it: fix VERIFY_DIR in paths.ts.`,
    );
  }
  if (workspaceRootOf(app, repoRoot) || workspaceRootOf(verifyDir, repoRoot)) {
    throw new VerifyFailure(
      `${q(app)} is matched by pnpm-workspace.yaml, so create would install it as a workspace member: move VERIFY_DIR out of the workspace's patterns.`,
    );
  }
}

/**
 * The variables that identify the `pnpm run` script, which must not reach npm or Next.js,
 * plus `NODE_PATH` and `FORCE_COLOR`, which would undo a clean resolution and
 * `NO_COLOR`. Every other variable, `npm_config_*` settings a person or CI set
 * included, is kept.
 */
const DROPPED =
  /^(?:npm_config_user_agent|npm_lifecycle_\w+|npm_package_\w+|npm_execpath|npm_node_execpath|npm_command|PNPM_SCRIPT_SRC_DIR|INIT_CWD|NODE_PATH|FORCE_COLOR)$/;

/**
 * The environment every child gets: this process's, without the variables
 * in `DROPPED` (the user agent among them, which create-next-app reads to
 * choose a package manager) and without any `PATH` entry inside this
 * repository, plus settings that keep the output short and nothing phoning
 * home.
 */
export function childEnv(
  env: Record<string, string | undefined>,
  repoRoot: string,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    if (value !== undefined && !DROPPED.test(key)) out[key] = value;
  }
  if (out.PATH !== undefined) {
    out.PATH = out.PATH.split(delimiter)
      .filter((entry) => entry !== "" && !isInside(entry, repoRoot))
      .join(delimiter);
  }
  return {
    ...out,
    NEXT_TELEMETRY_DISABLED: "1",
    NO_COLOR: "1",
    npm_config_audit: "false",
    npm_config_fund: "false",
    npm_config_update_notifier: "false",
  };
}

const bin = (app: string, name: string) =>
  join(app, "node_modules", ".bin", name);

/** `uiid-recipes create`, through the real bin, run by this Node. */
export function createStep(node: string, { repoRoot, app }: VerifyPaths): Step {
  return {
    name: "create",
    command: node,
    args: [join(repoRoot, "packages/recipes/src/cli.mjs"), "create", app],
    cwd: repoRoot,
    timeoutMs: TIMEOUTS.create,
  };
}

/** The app's own lint script. create-next-app writes the app with npm. */
export const lintStep = (app: string): Step => ({
  name: "lint",
  command: "npm",
  args: ["run", "lint"],
  cwd: app,
  timeoutMs: TIMEOUTS.lint,
});

/** Next.js writes `next-env.d.ts` and the route types, which `tsc` needs. */
export const typegenStep = (app: string): Step => ({
  name: "typegen",
  command: bin(app, "next"),
  args: ["typegen"],
  cwd: app,
  timeoutMs: TIMEOUTS.typegen,
});

export const tscStep = (app: string): Step => ({
  name: "tsc",
  command: bin(app, "tsc"),
  args: ["--noEmit"],
  cwd: app,
  timeoutMs: TIMEOUTS.tsc,
});

export const buildStep = (app: string, name = "build"): Step => ({
  name,
  command: bin(app, "next"),
  args: ["build"],
  cwd: app,
  timeoutMs: TIMEOUTS.build,
});

/** A command as printed, with paths inside the repository relative to it. */
export function showCommand({ command, args, cwd }: Command, repoRoot: string) {
  const short = (arg: string) =>
    isAbsolute(arg) && isInside(arg, repoRoot)
      ? relative(repoRoot, arg) || "."
      : arg;
  return `${commandLine({ command: short(command), args: args.map(short) })} (in ${q(short(cwd))})`;
}

/** Whether a step passed. */
export const passed = (result: StepResult) =>
  !result.startError && !result.timedOut && result.code === 0;

/** What happened to a step that did not pass, as a clause. */
export function describeExit(step: Step, result: StepResult): string {
  if (result.startError) {
    return `${step.name} could not start (${result.startError})`;
  }
  if (result.timedOut) {
    return `${step.name} did not finish within ${step.timeoutMs / MINUTE} minutes, so verify stopped it`;
  }
  if (result.signal) return `${step.name} was stopped by ${result.signal}`;
  return `${step.name} exited with code ${result.code}`;
}

const ESCAPE = new RegExp(
  `${String.fromCharCode(27)}\\[[0-9;?]*[ -/]*[@-~]`,
  "g",
);

/** A line of output without color codes or other control characters. */
const plain = (line: string) =>
  [...line.replace(ESCAPE, "")].filter((c) => c >= " " || c === "\t").join("");

const sleep = (ms: number) =>
  new Promise<void>((done) => setTimeout(done, ms).unref());

/** Whether `promise` settles within `ms`. */
const settles = (promise: Promise<unknown>, ms: number) =>
  Promise.race([promise.then(() => true), sleep(ms).then(() => false)]);

/** Every child verify started that has not exited, for `stopAll`. */
const live = new Set<ChildProcess>();

/** Signals a child's whole process group: npm, npx and next start their own children. */
function signalGroup(child: ChildProcess, signal: NodeJS.Signals) {
  if (child.pid === undefined) return;
  try {
    process.kill(-child.pid, signal);
  } catch {
    try {
      child.kill(signal);
    } catch {
      // Already gone.
    }
  }
}

/** Kills every child verify started, with everything they started. For a signal. */
export function stopAll(): void {
  for (const child of live) signalGroup(child, "SIGKILL");
}

export type Child = {
  done: Promise<Exit>;
  exited: () => boolean;
  tail: () => string[];
  /** SIGTERM to its process group, then SIGKILL after five seconds. */
  stop: () => Promise<void>;
};

/** Starts a command with no shell, in its own process group, logging its output. */
export function startChild(
  { command, args, cwd }: Command,
  { env, logPath }: { env: Record<string, string>; logPath: string },
): Child {
  const lines: string[] = [];
  const keep = (line: string) => {
    lines.push(plain(line));
    if (lines.length > KEEP) lines.shift();
  };
  const log = createWriteStream(logPath);
  log.on("error", () => {});
  let logOpen = true;
  const write = (text: string | Buffer) => {
    if (logOpen) log.write(text);
  };
  write(`$ ${commandLine({ command, args })}\n# in ${cwd}\n\n`);

  let exit: Exit | undefined;
  const child = spawn(command, args, {
    cwd,
    env,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  live.add(child);
  for (const stream of [child.stdout, child.stderr]) {
    let partial = "";
    stream?.on("data", (chunk: Buffer) => {
      write(chunk);
      const parts = (partial + chunk.toString("utf8")).split(/\r\n|\r|\n/);
      partial = parts.pop() ?? "";
      parts.forEach(keep);
    });
    stream?.on("end", () => {
      if (partial) keep(partial);
      partial = "";
    });
  }

  const done = new Promise<Exit>((settle) => {
    const finish = (result: Exit) => {
      if (exit) return;
      exit = result;
      live.delete(child);
      // Anything the child left running in its group goes with it.
      signalGroup(child, "SIGTERM");
      logOpen = false;
      log.end();
      settle(result);
    };
    child.once("error", (error) =>
      finish({ code: null, signal: null, startError: describe(error) }),
    );
    // `close` waits for the output to end, which a grandchild holding the
    // pipe open could delay forever, so `exit` finishes a second later.
    child.once("exit", (code, signal) => {
      setTimeout(() => finish({ code, signal }), 1000).unref();
    });
    child.once("close", (code, signal) => finish({ code, signal }));
  });

  const stop = async () => {
    if (exit) return;
    signalGroup(child, "SIGTERM");
    if (await settles(done, 5000)) return;
    signalGroup(child, "SIGKILL");
    await settles(done, 5000);
  };

  return {
    done,
    exited: () => exit !== undefined,
    tail: () => [...lines],
    stop,
  };
}

const seconds = (ms: number) => `${Math.round(ms / 1000)}s`;

/** Runs a step to its end, or stops it at its timeout. */
export async function runStep(
  step: Step,
  {
    env,
    logPath,
    log,
    heartbeatMs = 30_000,
  }: {
    env: Record<string, string>;
    logPath: string;
    log: (line: string) => void;
    heartbeatMs?: number;
  },
): Promise<StepResult> {
  const started = Date.now();
  const child = startChild(step, { env, logPath });
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    void child.stop();
  }, step.timeoutMs);
  const beat = setInterval(
    () => log(`      still running after ${seconds(Date.now() - started)}`),
    heartbeatMs,
  );
  try {
    const exit = await child.done;
    return { ...exit, timedOut, tail: child.tail(), ms: Date.now() - started };
  } finally {
    clearTimeout(timer);
    clearInterval(beat);
  }
}

/** The part of a socket server `freePort` uses. */
type PortProbe = {
  unref(): unknown;
  once(event: "error", listener: (error: Error) => void): unknown;
  listen(port: number, host: string, listener: () => void): unknown;
  address(): unknown;
  close(listener: () => void): unknown;
};

/** A port nothing listens on, chosen by the system, so no port is hard-coded. */
export function freePort(
  create: () => PortProbe = createServer,
): Promise<number> {
  return new Promise((done, fail) => {
    const probe = create();
    probe.unref();
    probe.once("error", fail);
    probe.listen(0, HOST, () => {
      const address = probe.address();
      const port =
        isRecord(address) && typeof address.port === "number"
          ? address.port
          : 0;
      probe.close(() =>
        port > 0 ? done(port) : fail(new Error("The system gave no port")),
      );
    });
  });
}

/** Asks `url` until anything answers, the server exits, or the time is up. */
export async function waitForServer(
  url: string,
  {
    timeoutMs,
    exited,
    intervalMs = 250,
    fetch = globalThis.fetch,
  }: {
    timeoutMs: number;
    exited: () => boolean;
    intervalMs?: number;
    fetch?: (url: string, init: { signal: AbortSignal }) => Promise<unknown>;
  },
): Promise<"ready" | "exited" | "timeout"> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    if (exited()) return "exited";
    try {
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      // An answer from a port the server never bound is not the server's.
      return exited() ? "exited" : "ready";
    } catch {
      // Not listening yet.
    }
    if (exited()) return "exited";
    if (Date.now() >= deadline) return "timeout";
    await sleep(intervalMs);
  }
}

/** The lines that show a child's output, for a failure report. */
const outputDetails = (
  who: string,
  tail: string[],
  logPath: string,
  show: (path: string) => string,
) =>
  tail.length === 0
    ? [`${who} printed nothing (its log is ${show(logPath)})`]
    : [
        `the last ${tail.length} line${tail.length === 1 ? "" : "s"} ${who} printed (all of them are in ${show(logPath)}):`,
        ...tail.map((line) => `  | ${line}`),
      ];

/** Starts the built app with `next start` on a free port and waits for it to answer. */
export async function serve(
  app: string,
  { env, logPath }: { env: Record<string, string>; logPath: string },
): Promise<Server> {
  const port = await freePort();
  const child = startChild(
    {
      command: bin(app, "next"),
      args: ["start", "--hostname", HOST, "--port", String(port)],
      cwd: app,
    },
    { env, logPath },
  );
  const url = `http://${HOST}:${port}`;
  const state = await waitForServer(url, {
    timeoutMs: TIMEOUTS.server,
    exited: child.exited,
  });
  if (state !== "ready") {
    await child.stop();
    const exit = await child.done;
    throw new VerifyFailure(
      state === "exited"
        ? `next start exited (code ${exit.code}, signal ${exit.signal}${exit.startError ? `, ${exit.startError}` : ""}) before it answered at ${url}.`
        : `next start did not answer at ${url} within ${TIMEOUTS.server / 1000} seconds.`,
      outputDetails("next start", child.tail(), logPath, q),
    );
  }
  return { url, tail: child.tail, stop: child.stop };
}

const readJson = (path: string, what: string): unknown => {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new VerifyFailure(
      `${what} cannot be read (${describe(error)}).`,
      [],
      {
        cause: error,
      },
    );
  }
};

const hasLintScript = (pkg: unknown) =>
  isRecord(pkg) &&
  isRecord(pkg.scripts) &&
  typeof pkg.scripts.lint === "string";

type Version = { nums: number[]; pre: string | undefined };

const parseVersion = (text: string): Version | undefined => {
  const match = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:-([0-9A-Za-z.-]+))?$/.exec(
    text,
  );
  if (!match) return undefined;
  const nums = match
    .slice(1, 4)
    .filter((n) => n !== undefined)
    .map(Number);
  return { nums, pre: match[4] };
};

/** Compares two dot-separated prerelease tags; numeric parts numerically. */
const comparePre = (a: string, b: string) => {
  const [x, y] = [a.split("."), b.split(".")];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if (x[i] === undefined) return -1;
    if (y[i] === undefined) return 1;
    const [m, n] = [Number(x[i]), Number(y[i])];
    const diff =
      Number.isInteger(m) && Number.isInteger(n)
        ? m - n
        : x[i] < y[i]
          ? -1
          : x[i] > y[i]
            ? 1
            : 0;
    if (diff !== 0) return diff;
  }
  return 0;
};

/** Compares full versions: three numbers, then a prerelease ranks below none. */
const compare = (a: Version, b: Version) => {
  for (let i = 0; i < 3; i++) {
    const diff = (a.nums[i] ?? 0) - (b.nums[i] ?? 0);
    if (diff !== 0) return diff;
  }
  if (a.pre === b.pre) return 0;
  if (a.pre === undefined) return 1;
  if (b.pre === undefined) return -1;
  return comparePre(a.pre, b.pre);
};

/**
 * Whether `version`, an installed `x.y.z` or `x.y.z-pre`, satisfies `range`,
 * in the forms the manifest allows and npm reads: exact `1.2.3`, partial
 * `1.2` (any 1.2.x) or `1` (any 1.x), tilde `~1.2.3`, `~1.2`, `~1`, and caret
 * `^1.2.3`, `^0.10.0`, `^0.0.3`, `^1.2`, `^0`, each with an optional
 * prerelease. As in npm, an installed prerelease satisfies only a range
 * whose own prerelease has the same three numbers. Anything else is false.
 */
export function satisfies(version: string, range: string): boolean {
  const v = parseVersion(version);
  const op = range[0] === "^" || range[0] === "~" ? range[0] : "";
  const r = parseVersion(range.slice(op.length));
  if (!v || v.nums.length !== 3 || !r) return false;
  const [major, minor = 0, patch = 0] = r.nums;
  const given = r.nums.length;
  if (
    v.pre !== undefined &&
    !(
      r.pre !== undefined &&
      given === 3 &&
      compare(
        { ...v, pre: undefined },
        { nums: [major, minor, patch], pre: undefined },
      ) === 0
    )
  ) {
    return false;
  }
  const lower: Version = { nums: [major, minor, patch], pre: r.pre };
  if (compare(v, lower) < 0) return false;
  if (op === "" && given === 3) return compare(v, lower) === 0;
  // The first version the range excludes.
  let upper: number[];
  if (op === "^") {
    upper =
      major > 0 || given === 1
        ? [major + 1, 0, 0]
        : minor > 0 || given === 2
          ? [0, minor + 1, 0]
          : [0, 0, patch + 1];
  } else {
    upper = given === 1 ? [major + 1, 0, 0] : [major, minor + 1, 0];
  }
  return (
    compare({ nums: v.nums, pre: undefined }, { nums: upper, pre: undefined }) <
    0
  );
}

/**
 * Checks what `create` made before anything builds it: the recipe's files
 * are byte for byte `files/`, and each of the manifest's dependencies is
 * listed in `package.json` and installed as a real directory, not a link into
 * this repository, at a version the manifest's range allows. Returns whether the app has a lint
 * script, and one line per installed dependency.
 */
export function inspectApp({ recipesRoot, app }: VerifyPaths): {
  lint: boolean;
  installed: string[];
} {
  const pkg = readJson(join(app, "package.json"), "The app's package.json");

  const diff = compareRecipe(join(recipesRoot, "app-shell/files"), app);
  const problems = [
    ...diff.changed.map((file) => `changed ${q(file)}`),
    ...diff.missing.map((file) => `missing ${q(file)}`),
    ...diff.extra.map((file) => `extra ${q(file)}`),
    ...diff.extraDirectories.map((dir) => `extra directory ${q(dir)}`),
  ];
  if (problems.length > 0) {
    throw new VerifyFailure(
      `The app's copy of the recipe differs from files/: ${problems.join(", ")}.`,
    );
  }

  const installed: string[] = [];
  const declared =
    isRecord(pkg) && isRecord(pkg.dependencies) ? pkg.dependencies : {};
  for (const [name, range] of readRecipe("app-shell", recipesRoot, "create")
    .deps) {
    // npm saves `^<installed version>`, not the range it was given, so the
    // saved range is not compared; the installed version is, below.
    if (typeof declared[name] !== "string") {
      throw new VerifyFailure(
        `The app's package.json does not list ${q(name)} in its dependencies.`,
      );
    }
    const dir = join(app, "node_modules", name);
    const stat = lstatSync(dir, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink()) {
      throw new VerifyFailure(
        `${q(name)} in the app's node_modules is a symlink, so it did not come from the registry.`,
      );
    }
    if (!stat?.isDirectory()) {
      throw new VerifyFailure(
        `${q(name)} is not installed in the app's node_modules.`,
      );
    }
    const meta = readJson(
      join(dir, "package.json"),
      `${q(name)}'s package.json`,
    );
    const version = isRecord(meta) ? meta.version : undefined;
    if (typeof version !== "string" || !satisfies(version, range)) {
      throw new VerifyFailure(
        `The app has ${q(name)} ${JSON.stringify(version)} installed, which is outside the manifest's range ${q(range)}.`,
      );
    }
    installed.push(`${name} ${String(version)}, for ${range}`);
  }
  return { lint: hasLintScript(pkg), installed };
}

export type VerifyIo = {
  /** The Node binary that runs the bin. */
  node: string;
  log: (line: string) => void;
  /** Checks that the browser can run before anything is deleted. Returns one line to print. */
  preflight: () => Promise<string>;
  run: (step: Step, logPath: string) => Promise<StepResult>;
  serve: (app: string, logPath: string) => Promise<Server>;
  /** The browser checks on the starter pages and on the added page. Each throws a `VerifyFailure`. */
  checkStarter: (url: string) => Promise<void>;
  checkAdded: (url: string) => Promise<void>;
};

const asFailure = (error: unknown) =>
  error instanceof VerifyFailure
    ? error
    : new VerifyFailure(
        `it threw ${describe(error)}.`,
        error instanceof Error && error.stack
          ? error.stack
              .split("\n")
              .slice(1, 8)
              .map((line) => line.trim())
          : [],
        { cause: error },
      );

/** The whole run. Returns the exit code. */
export async function runVerify(
  paths: VerifyPaths,
  io: VerifyIo,
): Promise<number> {
  const started = Date.now();
  const { repoRoot, verifyDir, app } = paths;
  const logs = join(verifyDir, "logs");
  const show = (path: string) => q(relative(repoRoot, path) || ".");

  let index = 0;
  const begin = (what: string) => {
    index++;
    io.log(`[${index}/${STEPS.length}] ${STEPS[index - 1]}: ${what}`);
  };
  const logPath = (name: string) =>
    join(logs, `${String(index).padStart(2, "0")}-${name}.log`);

  const run = async (step: Step) => {
    const at = logPath(step.name);
    io.log(`      $ ${showCommand(step, repoRoot)}`);
    const result = await io.run(step, at);
    if (!passed(result)) {
      throw new VerifyFailure(
        `${describeExit(step, result)}.`,
        outputDetails("it", result.tail, at, show),
      );
    }
    io.log(`      ok in ${seconds(result.ms)}`);
  };

  const browse = async (check: (url: string) => Promise<void>) => {
    const at = logPath("next-start");
    io.log(`      $ next start --hostname ${HOST} --port <a free port>`);
    const server = await io.serve(app, at);
    io.log(`      serving at ${server.url}`);
    try {
      await check(server.url);
    } catch (error) {
      const failure = asFailure(error);
      throw new VerifyFailure(
        failure.message,
        [
          ...failure.details,
          ...outputDetails("the server", server.tail(), at, show),
        ],
        { cause: error },
      );
    } finally {
      await server.stop();
    }
    io.log(`      ok`);
  };

  io.log(
    `recipes:verify: makes an app with uiid-recipes create in ${show(app)} and checks it, in ${STEPS.length} steps.`,
  );
  // Set once the guard has passed and the delete starts.
  let touched = false;
  try {
    begin("check that Playwright can launch Chromium");
    io.log(`      ${await io.preflight()}`);

    begin(`delete ${show(verifyDir)}, left by the last run, and make it again`);
    checkVerifyDir(paths);
    touched = true;
    rmSync(verifyDir, { recursive: true, force: true });
    mkdirSync(logs, { recursive: true });

    begin(
      "run uiid-recipes create, with the real create-next-app and npm registry",
    );
    await run(createStep(io.node, paths));

    begin(
      "compare the recipe's files with files/ and check what npm installed",
    );
    const { lint, installed } = inspectApp(paths);
    for (const line of installed) io.log(`      ${line}`);

    if (lint) {
      begin("run the app's lint script");
      await run(lintStep(app));
    } else {
      begin("skipped, because the scaffold gave the app no lint script");
    }

    begin("generate next-env.d.ts and the route types, which tsc reads");
    await run(typegenStep(app));

    begin("typecheck the app");
    await run(tscStep(app));

    begin("build the app for production");
    await run(buildStep(app));

    begin(
      "serve the build and check the sidebar, breadcrumbs and toggle in Chromium",
    );
    await browse(io.checkStarter);

    begin(`add ${q(EXTRA.label)} to nav.ts and a page.tsx at ${EXTRA.path}`);
    for (const line of addExtraPage(app)) io.log(`      ${line}`);

    begin("build the app again");
    await run(buildStep(app, "rebuild"));

    begin("serve the new build and check the new page in Chromium");
    await browse(io.checkAdded);

    io.log(
      `recipes:verify: passed in ${seconds(Date.now() - started)}. The app is in ${show(app)}; the next run deletes it first.`,
    );
    return 0;
  } catch (error) {
    const failure = asFailure(error);
    io.log("");
    io.log(
      `recipes:verify: FAILED at step ${index}/${STEPS.length}, ${STEPS[index - 1]}: ${failure.message}`,
    );
    for (const line of failure.details) io.log(`  ${line}`);
    io.log(
      !touched
        ? `  Nothing was deleted or made.`
        : `  The app and the logs are left in ${show(verifyDir)} to inspect; the next run deletes them first.`,
    );
    return 1;
  }
}
