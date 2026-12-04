// @vitest-environment node
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";

import { afterAll, describe, expect, it } from "vitest";

import {
  buildNavTrail,
  findActiveItem,
  listNavItems,
  type NavEntry,
} from "../app-shell/files/lib/nav.ts";
import { workspaceRootOf } from "./add.ts";
import {
  APP_SHELL_FILES,
  RECIPES_ROOT,
  REPO_ROOT,
  VERIFY_APP,
  VERIFY_DIR,
} from "./paths.ts";
import { removeTempDirs, tempDir, write } from "./test-utils.ts";
import {
  addNavItem,
  buildStep,
  checkVerifyDir,
  childEnv,
  createStep,
  describeExit,
  EXTRA,
  EXTRA_PAGE,
  freePort,
  lintStep,
  passed,
  runStep,
  runVerify,
  satisfies,
  type Server,
  showCommand,
  STARTER,
  type Step,
  STEPS,
  type StepResult,
  tscStep,
  typegenStep,
  VerifyFailure,
  type VerifyIo,
  type VerifyPaths,
  waitForServer,
} from "./verify-app.ts";

// No test here starts a browser, a server, npx or a package manager. The
// runStep tests start only the Node binary running these tests, and the
// runVerify tests drive every step through stubs.
afterAll(removeTempDirs);

const TEMPLATE_NAV = join(RECIPES_ROOT, "app-shell/templates/nav.ts");

/** Imports a nav.ts. Its one import is type-only, so it loads on its own. */
const importNav = async (file: string): Promise<NavEntry[]> =>
  (await import(/* @vite-ignore */ pathToFileURL(file).href)).NAV;

describe("the verify directory", () => {
  it("is git-ignored, with everything in it", () => {
    for (const path of [VERIFY_DIR, VERIFY_APP, join(VERIFY_APP, "nav.ts")]) {
      const result = spawnSync("git", ["check-ignore", "-q", path], {
        cwd: REPO_ROOT,
      });
      expect(result.status, path).toBe(0);
    }
  });

  it("is not a member of this repository's workspace", () => {
    expect(workspaceRootOf(VERIFY_DIR, REPO_ROOT)).toBeUndefined();
    expect(workspaceRootOf(VERIFY_APP, REPO_ROOT)).toBeUndefined();
    expect(() =>
      checkVerifyDir({
        repoRoot: REPO_ROOT,
        recipesRoot: RECIPES_ROOT,
        verifyDir: VERIFY_DIR,
        app: VERIFY_APP,
      }),
    ).not.toThrow();
  });

  it("is left alone by lint and format, whatever .gitignore says", () => {
    for (const config of [".oxlintrc.json", ".oxfmtrc.json"]) {
      const { ignorePatterns } = JSON.parse(
        readFileSync(join(REPO_ROOT, config), "utf8"),
      );
      expect(ignorePatterns, config).toContain(".recipes-verify/**");
    }
  });

  const paths = (repoRoot: string, verifyDir: string): VerifyPaths => ({
    repoRoot,
    recipesRoot: RECIPES_ROOT,
    verifyDir,
    app: join(verifyDir, "my-app"),
  });

  it.each([
    ["the repository itself", (repo: string) => repo],
    ["a directory outside it", () => tempDir()],
    ["a directory two levels down", (repo: string) => join(repo, "a/b")],
    ["its parent", (repo: string) => join(repo, "..")],
  ])("refuses to delete %s", (_, dir) => {
    const repo = tempDir();
    expect(() => checkVerifyDir(paths(repo, dir(repo)))).toThrow(
      /is not a directory directly inside the repository, so verify will not delete it/,
    );
  });

  it("refuses a directory whose app the workspace would claim", () => {
    const repo = tempDir();
    write(repo, { "pnpm-workspace.yaml": "packages:\n  - .verify/*\n" });
    expect(() => checkVerifyDir(paths(repo, join(repo, ".verify")))).toThrow(
      /is matched by pnpm-workspace\.yaml/,
    );
  });
});

describe("childEnv", () => {
  const repo = "/repo";

  it("drops what pnpm run adds for its scripts, Node's module path and FORCE_COLOR", () => {
    const env = childEnv(
      {
        HOME: "/home/me",
        npm_config_user_agent: "pnpm/10",
        npm_lifecycle_event: "recipes:verify",
        npm_lifecycle_script: "node packages/recipes/src/verify.ts",
        npm_package_name: "@uiid/design-system",
        npm_package_version: "0.10.0",
        npm_execpath: "/pnpm.cjs",
        npm_node_execpath: "/bin/node",
        npm_command: "run-script",
        PNPM_SCRIPT_SRC_DIR: repo,
        NODE_PATH: "/repo/node_modules",
        INIT_CWD: repo,
        FORCE_COLOR: "1",
        UNSET: undefined,
      },
      repo,
    );
    expect(env).toEqual({
      HOME: "/home/me",
      NEXT_TELEMETRY_DISABLED: "1",
      NO_COLOR: "1",
      npm_config_audit: "false",
      npm_config_fund: "false",
      npm_config_update_notifier: "false",
    });
  });

  it("keeps npm settings a person or CI set, such as a registry, a CA file or ignore-scripts", () => {
    const set = {
      npm_config_registry: "https://mirror.example/",
      NPM_CONFIG_CAFILE: "/etc/ca.pem",
      npm_config_ignore_scripts: "true",
      npm_config_https_proxy: "http://proxy:3128",
    };
    expect(childEnv(set, repo)).toMatchObject(set);
  });

  it("takes every PATH entry inside this repository off PATH, keeping the rest in order", () => {
    const PATH = [
      "/repo/node_modules/.bin",
      "/usr/local/bin",
      "/repo/packages/recipes/node_modules/.bin",
      "",
      "/repository/bin",
      "/usr/bin",
    ].join(delimiter);
    expect(childEnv({ PATH }, repo).PATH).toBe(
      ["/usr/local/bin", "/repository/bin", "/usr/bin"].join(delimiter),
    );
  });
});

const PATHS: VerifyPaths = {
  repoRoot: "/repo",
  recipesRoot: "/repo/packages/recipes",
  verifyDir: "/repo/.recipes-verify",
  app: "/repo/.recipes-verify/my-app",
};

describe("the steps", () => {
  it("runs the real bin with this Node, from the repository root", () => {
    expect(createStep("/bin/node", PATHS)).toEqual({
      name: "create",
      command: "/bin/node",
      args: [
        "/repo/packages/recipes/src/cli.mjs",
        "create",
        "/repo/.recipes-verify/my-app",
      ],
      cwd: "/repo",
      timeoutMs: 15 * 60_000,
    });
  });

  it("runs the app's own lint script with npm, and its own tsc and next", () => {
    const app = PATHS.app;
    const bin = (name: string) => `${app}/node_modules/.bin/${name}`;
    expect(
      [lintStep(app), typegenStep(app), tscStep(app), buildStep(app)].map(
        ({ name, command, args, cwd }) => [name, command, args, cwd],
      ),
    ).toEqual([
      ["lint", "npm", ["run", "lint"], app],
      ["typegen", bin("next"), ["typegen"], app],
      ["tsc", bin("tsc"), ["--noEmit"], app],
      ["build", bin("next"), ["build"], app],
    ]);
    expect(buildStep(app, "rebuild").name).toBe("rebuild");
  });

  it("prints paths inside the repository relative to it", () => {
    expect(showCommand(createStep("/bin/node", PATHS), "/repo")).toBe(
      `/bin/node packages/recipes/src/cli.mjs create .recipes-verify/my-app (in ".")`,
    );
    expect(showCommand(tscStep(PATHS.app), "/repo")).toBe(
      `.recipes-verify/my-app/node_modules/.bin/tsc --noEmit (in ".recipes-verify/my-app")`,
    );
  });
});

describe("describeExit", () => {
  const step = tscStep("/repo/.recipes-verify/my-app");
  const result = (r: Partial<StepResult>): StepResult => ({
    code: null,
    signal: null,
    timedOut: false,
    tail: [],
    ms: 0,
    ...r,
  });

  it.each([
    [{ code: 2 }, "tsc exited with code 2"],
    [{ signal: "SIGKILL" }, "tsc was stopped by SIGKILL"],
    [
      { timedOut: true, signal: "SIGTERM" },
      "tsc did not finish within 5 minutes, so verify stopped it",
    ],
    [{ startError: "ENOENT" }, "tsc could not start (ENOENT)"],
  ])("says what happened to the step: %j", (r, sentence) => {
    expect(describeExit(step, result(r))).toBe(sentence);
  });

  it.each([
    [{ code: 0 }, true],
    [{ code: 1 }, false],
    [{ code: null, signal: "SIGKILL" }, false],
    [{ code: null, signal: null }, false],
    [{ code: 0, timedOut: true }, false],
    [{ code: 0, startError: "ENOENT" }, false],
  ])("counts %j as passed: %s", (r, expected) => {
    expect(passed(result(r))).toBe(expected);
  });
});

describe("runStep", () => {
  const node = process.execPath;
  const step = (script: string, timeoutMs = 10_000, ...args: string[]) => ({
    name: "node",
    command: node,
    args: ["-e", script, ...args],
    cwd: tempDir(),
    timeoutMs,
  });
  const run = (s: Step, logPath = join(tempDir(), "step.log")) =>
    runStep(s, {
      env: { PATH: process.env.PATH ?? "" },
      logPath,
      log: () => {},
    });

  it("passes on exit 0 and keeps the last lines of stdout and stderr, without colors", async () => {
    const result = await run(
      step(
        `console.log("one\\ntwo"); console.error("\\u001b[31mred\\u001b[39m"); process.stdout.write("last")`,
      ),
    );
    expect(result).toMatchObject({ code: 0, signal: null, timedOut: false });
    expect(result.startError).toBeUndefined();
    expect([...result.tail].sort()).toEqual(["last", "one", "red", "two"]);
  });

  it("reports the exit code", async () => {
    expect((await run(step("process.exit(3)"))).code).toBe(3);
  });

  it("writes everything the child printed, and the command, to the log file", async () => {
    const logPath = join(tempDir(), "step.log");
    await run(step(`console.log("hello")`), logPath);
    const log = readFileSync(logPath, "utf8");
    expect(log).toContain(`$ ${node} -e`);
    expect(log).toContain("hello\n");
  });

  it("stops a child that runs past its timeout", async () => {
    const started = Date.now();
    const result = await run(step("setInterval(() => {}, 1000)", 300));
    expect(result.timedOut).toBe(true);
    expect(result.code).toBeNull();
    expect(Date.now() - started).toBeLessThan(8_000);
  });

  it("reports a command that cannot start", async () => {
    const result = await run({
      name: "missing",
      command: join(tempDir(), "no-such-command"),
      args: [],
      cwd: tempDir(),
      timeoutMs: 10_000,
    });
    expect(result.startError).toMatch(/^ENOENT at "/);
  });

  it("passes arguments literally, with no shell", async () => {
    const script =
      "process.exit(process.argv[1] === '$HOME' && process.argv[2] === 'a;b' ? 0 : 5)";
    expect((await run(step(script, 10_000, "$HOME", "a;b"))).code).toBe(0);
  });

  it("gives the child only the environment it is handed", async () => {
    const script = "process.exit(process.env.npm_config_user_agent ? 5 : 0)";
    expect((await run(step(script))).code).toBe(0);
  });
});

describe("waitForServer", () => {
  const options = (fetch: () => Promise<unknown>, exited = () => false) => ({
    timeoutMs: 200,
    intervalMs: 10,
    exited,
    fetch,
  });

  it("is ready on the first answer, whatever its status", async () => {
    expect(
      await waitForServer(
        "http://x",
        options(async () => ({ status: 500 })),
      ),
    ).toBe("ready");
  });

  it("keeps asking while the connection is refused", async () => {
    let calls = 0;
    const fetch = async () => {
      if (++calls < 3) throw new Error("ECONNREFUSED");
      return {};
    };
    expect(await waitForServer("http://x", options(fetch))).toBe("ready");
    expect(calls).toBe(3);
  });

  it("does not count an answer once the server has exited, which another process gave", async () => {
    let exited = false;
    const fetch = async () => {
      exited = true;
      return {};
    };
    expect(
      await waitForServer(
        "http://x",
        options(fetch, () => exited),
      ),
    ).toBe("exited");
  });

  it("stops when the server exits", async () => {
    const fetch = async () => {
      throw new Error("ECONNREFUSED");
    };
    expect(
      await waitForServer(
        "http://x",
        options(fetch, () => true),
      ),
    ).toBe("exited");
  });

  it("gives up after its timeout", async () => {
    const fetch = async () => {
      throw new Error("ECONNREFUSED");
    };
    expect(await waitForServer("http://x", options(fetch))).toBe("timeout");
  });
});

describe("freePort", () => {
  type Listener = () => void;
  const probe = (address: unknown, fail?: Error) => {
    const calls: unknown[] = [];
    const server = {
      unref: () => server,
      once: (_event: "error", listener: (error: Error) => void) => {
        if (fail) queueMicrotask(() => listener(fail));
        return server;
      },
      listen: (port: number, host: string, listener: Listener) => {
        calls.push([port, host]);
        if (!fail) queueMicrotask(listener);
        return server;
      },
      address: () => address,
      close: (listener: Listener) => {
        queueMicrotask(listener);
        return server;
      },
    };
    return { server, calls };
  };

  it("asks the system for a free port on the loopback address", async () => {
    const { server, calls } = probe({ port: 41234 });
    expect(await freePort(() => server)).toBe(41234);
    expect(calls).toEqual([[0, "127.0.0.1"]]);
  });

  it("fails when no port can be had", async () => {
    await expect(
      freePort(() => probe(null, new Error("EACCES")).server),
    ).rejects.toThrow("EACCES");
    await expect(freePort(() => probe(null).server)).rejects.toThrow(/no port/);
  });
});

describe("what the browser checks expect", () => {
  it("names every item and group in the starter nav.ts", async () => {
    const nav = await importNav(TEMPLATE_NAV);
    expect(listNavItems(nav).map(({ label, href }) => [label, href])).toEqual(
      STARTER.links,
    );
    expect(nav.filter((entry) => "items" in entry).map((g) => g.label)).toEqual(
      [STARTER.group],
    );
  });

  it("has the nested starter page's item and breadcrumbs right", async () => {
    const nav = await importNav(TEMPLATE_NAV);
    const { path, label, crumbs } = STARTER.nested;
    expect(findActiveItem(nav, path)?.label).toBe(label);
    expect(buildNavTrail(nav, path).map((crumb) => crumb.label)).toEqual(
      crumbs,
    );
  });

  it("adds one item to the starter's group, after its last item", async () => {
    const source = readFileSync(TEMPLATE_NAV, "utf8");
    const edited = addNavItem(source);
    expect(edited.split("\n")).toHaveLength(source.split("\n").length + 1);
    const file = join(tempDir(), "nav.ts");
    writeFileSync(file, edited);
    const nav = await importNav(file);
    expect(listNavItems(nav).map(({ label, href }) => [label, href])).toEqual(
      EXTRA.links,
    );
    expect(findActiveItem(nav, EXTRA.path)?.label).toBe(EXTRA.label);
    expect(buildNavTrail(nav, EXTRA.path).map((c) => c.label)).toEqual(
      EXTRA.crumbs,
    );
  });

  it("refuses a nav.ts without the line it adds after", () => {
    expect(() => addNavItem("export const NAV = [];\n")).toThrow(VerifyFailure);
  });

  it("writes a page whose heading is the new item's label", () => {
    expect(EXTRA_PAGE).toContain(`\n      ${EXTRA.label}\n`);
    expect(EXTRA_PAGE).toContain(`from "@uiid/design-system"`);
  });
});

describe("satisfies", () => {
  it.each([
    // caret
    ["0.10.0", "^0.10.0", true],
    ["0.10.7", "^0.10.0", true],
    ["0.11.0", "^0.10.0", false],
    ["0.9.9", "^0.10.0", false],
    ["3.1.0", "^3.0.2", true],
    ["3.0.1", "^3.0.2", false],
    ["4.0.0", "^3.0.2", false],
    ["0.0.3", "^0.0.3", true],
    ["0.0.4", "^0.0.3", false],
    ["1.9.0", "^1.2", true],
    ["0.9.0", "^0", true],
    ["1.0.0", "^0", false],
    ["0.0.9", "^0.0", true],
    ["0.1.0", "^0.0", false],
    // tilde
    ["1.2.9", "~1.2.3", true],
    ["1.3.0", "~1.2.3", false],
    ["1.2.0", "~1.2", true],
    ["1.9.0", "~1", true],
    ["2.0.0", "~1", false],
    // exact and partial
    ["1.2.3", "1.2.3", true],
    ["1.2.4", "1.2.3", false],
    ["1.2.9", "1.2", true],
    ["1.3.0", "1.2", false],
    ["1.9.9", "1", true],
    // prereleases
    ["2.0.0-rc.2", "^2.0.0-rc.1", true],
    ["2.0.0-rc.10", "^2.0.0-rc.2", true],
    ["2.0.0-rc.0", "^2.0.0-rc.1", false],
    ["2.1.0", "^2.0.0-rc.1", true],
    ["2.1.0-rc.1", "^2.0.0-rc.1", false],
    ["0.10.1-beta", "^0.10.0", false],
    // not versions this compares
    ["0.10", "^0.10.0", false],
    ["0.10.0", "workspace:*", false],
    ["0.10.0", ">=0.10.0", false],
  ])("%s against %s is %s", (version, range, expected) => {
    expect(satisfies(version, range)).toBe(expected);
  });
});

describe("runVerify", () => {
  const MANIFEST = JSON.parse(
    readFileSync(join(RECIPES_ROOT, "app-shell/recipe.json"), "utf8"),
  );

  /** The versions the real run installed; npm saves `^<version>`, not the manifest's range. */
  const INSTALLED: Record<string, string> = {
    "@uiid/design-system": "0.10.0",
    "@uiid/icons": "0.10.0",
    jotai: "3.1.0",
  };

  /** What a successful create leaves: the recipe, nav.ts, and each dependency installed. */
  const fakeApp = (app: string, scripts: Record<string, string> = {}) => {
    cpSync(APP_SHELL_FILES, app, { recursive: true });
    mkdirSync(join(app, "app"), { recursive: true });
    writeFileSync(join(app, "nav.ts"), readFileSync(TEMPLATE_NAV));
    const saved = Object.fromEntries(
      Object.keys(MANIFEST.dependencies).map((name) => [
        name,
        `^${INSTALLED[name]}`,
      ]),
    );
    write(app, {
      "package.json": JSON.stringify({
        name: "my-app",
        scripts: { dev: "next dev", ...scripts },
        dependencies: { next: "16.0.0", ...saved },
      }),
    });
    for (const name of Object.keys(MANIFEST.dependencies)) {
      write(join(app, "node_modules", name), {
        "package.json": JSON.stringify({ name, version: INSTALLED[name] }),
      });
    }
  };

  const ok = (tail: string[] = []): StepResult => ({
    code: 0,
    signal: null,
    timedOut: false,
    tail,
    ms: 1500,
  });

  const setup = ({
    scripts,
    failAt,
    afterCreate = () => {},
    preflight = async () => "Chromium 1 launches headless",
    checkStarter = async () => {},
  }: {
    scripts?: Record<string, string>;
    failAt?: string;
    afterCreate?: (app: string) => void;
    preflight?: () => Promise<string>;
    checkStarter?: (url: string) => Promise<void>;
  } = {}) => {
    const repoRoot = tempDir();
    const verifyDir = join(repoRoot, ".recipes-verify");
    const paths: VerifyPaths = {
      repoRoot,
      recipesRoot: RECIPES_ROOT,
      verifyDir,
      app: join(verifyDir, "my-app"),
    };
    const out: string[] = [];
    const events: string[] = [];
    const io: VerifyIo = {
      node: "/bin/node",
      log: (line) => out.push(line),
      preflight: async () => {
        events.push("preflight");
        return preflight();
      },
      run: async (step, logPath) => {
        events.push(`run ${step.name} ${logPath.slice(verifyDir.length + 1)}`);
        if (step.name === "create") {
          fakeApp(paths.app, scripts);
          afterCreate(paths.app);
        }
        return step.name === failAt
          ? { ...ok(["building...", "Type error: nope"]), code: 1 }
          : ok();
      },
      serve: async (app, logPath): Promise<Server> => {
        events.push(`serve ${logPath.slice(verifyDir.length + 1)}`);
        expect(app).toBe(paths.app);
        return {
          url: "http://127.0.0.1:4000",
          tail: () => ["server line"],
          stop: async () => {
            events.push("stop");
          },
        };
      },
      checkStarter: async (url) => {
        events.push(`checkStarter ${url}`);
        await checkStarter(url);
      },
      checkAdded: async (url) => {
        events.push(`checkAdded ${url}`);
      },
    };
    return { paths, io, out, events };
  };

  it("runs every step in order and passes", async () => {
    const { paths, io, out, events } = setup();
    expect(await runVerify(paths, io)).toBe(0);
    expect(events).toEqual([
      "preflight",
      "run create logs/03-create.log",
      "run typegen logs/06-typegen.log",
      "run tsc logs/07-tsc.log",
      "run build logs/08-build.log",
      "serve logs/09-next-start.log",
      "checkStarter http://127.0.0.1:4000",
      "stop",
      "run rebuild logs/11-rebuild.log",
      "serve logs/12-next-start.log",
      "checkAdded http://127.0.0.1:4000",
      "stop",
    ]);
    const headers = out.filter((line) => /^\[\d+\/\d+\]/.test(line));
    expect(headers).toHaveLength(STEPS.length);
    expect(headers.map((line) => line.split(":")[0])).toEqual(
      STEPS.map((name, i) => `[${i + 1}/${STEPS.length}] ${name}`),
    );
    expect(out).toContain(
      `[5/12] lint: skipped, because the scaffold gave the app no lint script`,
    );
    expect(out).toContain(
      `      $ /bin/node packages/recipes/src/cli.mjs create .recipes-verify/my-app (in ".")`,
    );
    expect(out).toContain(`      @uiid/design-system 0.10.0, for ^0.10.0`);
    expect(out.at(-1)).toMatch(
      /^recipes:verify: passed in \d+s\. The app is in "\.recipes-verify\/my-app"; the next run deletes it first\.$/,
    );
  });

  it("adds the new item to nav.ts and writes its page", async () => {
    const { paths, io } = setup();
    expect(await runVerify(paths, io)).toBe(0);
    expect(readFileSync(join(paths.app, "nav.ts"), "utf8")).toBe(
      addNavItem(readFileSync(TEMPLATE_NAV, "utf8")),
    );
    expect(
      readFileSync(join(paths.app, `app${EXTRA.path}/page.tsx`), "utf8"),
    ).toBe(EXTRA_PAGE);
  });

  it("deletes what the last run left before it creates the app", async () => {
    const { paths, io } = setup({
      afterCreate: () => {
        expect(existsSync(join(paths.verifyDir, "old.txt"))).toBe(false);
      },
    });
    write(paths.verifyDir, { "old.txt": "x\n", "my-app/package.json": "{}" });
    expect(await runVerify(paths, io)).toBe(0);
  });

  it("runs the app's lint script when the scaffold gave it one", async () => {
    const { paths, io, events } = setup({ scripts: { lint: "eslint" } });
    expect(await runVerify(paths, io)).toBe(0);
    expect(events).toContain("run lint logs/05-lint.log");
  });

  it("stops at the first step that fails, printing its output and where the app is", async () => {
    const { paths, io, out, events } = setup({ failAt: "tsc" });
    expect(await runVerify(paths, io)).toBe(1);
    expect(events.at(-1)).toBe("run tsc logs/07-tsc.log");
    const failure = out.slice(out.indexOf("") + 1);
    expect(failure).toEqual([
      `recipes:verify: FAILED at step 7/12, tsc: tsc exited with code 1.`,
      `  the last 2 lines it printed (all of them are in ".recipes-verify/logs/07-tsc.log"):`,
      `    | building...`,
      `    | Type error: nope`,
      `  The app and the logs are left in ".recipes-verify" to inspect; the next run deletes them first.`,
    ]);
  });

  it("stops the server when a browser check fails, and prints what the server said", async () => {
    const { paths, io, out, events } = setup({
      checkStarter: async () => {
        throw new VerifyFailure("The breadcrumbs are wrong.", ["detail"]);
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(events.slice(-2)).toEqual([
      "checkStarter http://127.0.0.1:4000",
      "stop",
    ]);
    expect(out).toContain(
      `recipes:verify: FAILED at step 9/12, check the starter: The breadcrumbs are wrong.`,
    );
    expect(out).toContain(`  detail`);
    expect(out).toContain(`    | server line`);
  });

  it("fails when the app's copy of the recipe differs from files/", async () => {
    const { paths, io, out } = setup({
      afterCreate: (app) => {
        writeFileSync(join(app, "lib/nav.ts"), "changed\n");
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(out).toContain(
      `recipes:verify: FAILED at step 4/12, inspect: The app's copy of the recipe differs from files/: changed "lib/nav.ts".`,
    );
  });

  it("fails when a dependency is linked rather than installed from the registry", async () => {
    const { paths, io, out } = setup({
      afterCreate: (app) => {
        const dir = join(app, "node_modules/@uiid/icons");
        rmSync(dir, { recursive: true });
        symlinkSync(tempDir(), dir);
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(out).toContain(
      `recipes:verify: FAILED at step 4/12, inspect: "@uiid/icons" in the app's node_modules is a symlink, so it did not come from the registry.`,
    );
  });

  it("fails when package.json does not list a dependency", async () => {
    const { paths, io, out } = setup({
      afterCreate: (app) => {
        write(app, {
          "package.json": JSON.stringify({ dependencies: { next: "16" } }),
        });
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(out).toContain(
      `recipes:verify: FAILED at step 4/12, inspect: The app's package.json does not list "@uiid/design-system" in its dependencies.`,
    );
  });

  it("fails when an installed version is outside the manifest's range", async () => {
    const { paths, io, out } = setup({
      afterCreate: (app) => {
        write(join(app, "node_modules/@uiid/icons"), {
          "package.json": JSON.stringify({ version: "0.11.0" }),
        });
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(out).toContain(
      `recipes:verify: FAILED at step 4/12, inspect: The app has "@uiid/icons" "0.11.0" installed, which is outside the manifest's range "^0.10.0".`,
    );
  });

  it("runs the directory guard before any delete, so a bad verify directory loses nothing", async () => {
    const { paths, io, out, events } = setup();
    write(paths.repoRoot, { "sentinel.txt": "keep\n" });
    const unsafe = { ...paths, verifyDir: paths.repoRoot };
    expect(await runVerify(unsafe, io)).toBe(1);
    expect(events).toEqual(["preflight"]);
    expect(readFileSync(join(paths.repoRoot, "sentinel.txt"), "utf8")).toBe(
      "keep\n",
    );
    expect(
      out.find((line) => line.startsWith("recipes:verify: FAILED")),
    ).toMatch(
      /^recipes:verify: FAILED at step 2\/12, clean: .* is not a directory directly inside the repository, so verify will not delete it/,
    );
    expect(out.at(-1)).toBe(`  Nothing was deleted or made.`);
  });

  it("deletes nothing when the preflight fails", async () => {
    const { paths, io, out, events } = setup({
      preflight: async () => {
        throw new VerifyFailure("Chromium is not installed.");
      },
    });
    write(paths.verifyDir, { "old.txt": "x\n" });
    expect(await runVerify(paths, io)).toBe(1);
    expect(events).toEqual(["preflight"]);
    expect(existsSync(join(paths.verifyDir, "old.txt"))).toBe(true);
    expect(out.at(-1)).toBe(`  Nothing was deleted or made.`);
  });

  it("turns an unexpected error into a failure that names it", async () => {
    const { paths, io, out } = setup({
      preflight: async () => {
        throw new TypeError("boom");
      },
    });
    expect(await runVerify(paths, io)).toBe(1);
    expect(out).toContain(
      `recipes:verify: FAILED at step 1/12, preflight: it threw boom.`,
    );
  });
});
