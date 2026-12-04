/**
 * `pnpm recipes:verify`: runs `uiid-recipes create` for real into a
 * git-ignored directory of this repository that is no workspace member, then
 * lints, typechecks, builds and serves the app, and checks it in headless
 * Chromium. The steps are in verify-app.ts and the browser checks in
 * verify-browser.ts. It needs network access and takes minutes, so it is not
 * part of `pnpm test:run`.
 */
import type { BrowserType } from "playwright";

import { describe, q } from "./add.ts";
import { RECIPES_ROOT, REPO_ROOT, VERIFY_APP, VERIFY_DIR } from "./paths.ts";
import {
  childEnv,
  runStep,
  runVerify,
  serve,
  stopAll,
  VerifyFailure,
} from "./verify-app.ts";
import { checkAdded, checkStarter, preflight } from "./verify-browser.ts";

const env = childEnv(process.env, REPO_ROOT);
const log = (line: string) => console.log(line);

// Ctrl-C, a kill or a closed terminal stops every child with everything it
// started, including the server, then exits 128 plus the signal's number.
const SIGNALS = { SIGHUP: 129, SIGINT: 130, SIGTERM: 143 } as const;
for (const [signal, code] of Object.entries(SIGNALS)) {
  process.once(signal, () => {
    stopAll();
    console.log(
      `\nrecipes:verify: stopped by ${signal}, with every process it started; ${q(VERIFY_DIR)} is left as it was.`,
    );
    process.exit(code);
  });
}

let chromium: BrowserType | undefined;
const browser = () => {
  if (!chromium) throw new VerifyFailure("Chromium was never loaded.");
  return chromium;
};

process.exitCode = await runVerify(
  {
    repoRoot: REPO_ROOT,
    recipesRoot: RECIPES_ROOT,
    verifyDir: VERIFY_DIR,
    app: VERIFY_APP,
  },
  {
    node: process.execPath,
    log,
    preflight: async () => {
      try {
        // Resolved from the repository root's devDependencies.
        chromium = (await import("playwright")).chromium;
      } catch (error) {
        throw new VerifyFailure(
          `Playwright cannot be loaded from packages/recipes (${describe(error)}): run pnpm install at the repo root.`,
          [],
          { cause: error },
        );
      }
      return preflight(chromium);
    },
    run: (step, logPath) => runStep(step, { env, logPath, log }),
    serve: (app, logPath) => serve(app, { env, logPath }),
    checkStarter: (url) => checkStarter(browser())(url),
    checkAdded: (url) => checkAdded(browser())(url),
  },
);
