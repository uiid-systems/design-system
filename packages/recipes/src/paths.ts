/**
 * Where `recipes:sync` and `recipes:check` read from and write to. Resolved
 * with no trailing slash, so a symlink check on them sees the link itself.
 */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = resolve(here, "../../..");

/** This package's root, which holds one directory per recipe. */
export const RECIPES_ROOT = resolve(here, "..");

/** The app shell recipe, the one source of its files. */
export const APP_SHELL_FILES = resolve(here, "../app-shell/files");

/** The docs app, which runs a copy of the app shell. */
export const DOCS_APP = resolve(REPO_ROOT, "apps/docs");

/**
 * Where `recipes:verify` makes its app and keeps its logs: inside the repo,
 * git-ignored, and matched by no `pnpm-workspace.yaml` pattern, so `create`
 * treats it as any app outside the repo. Deleted at the start of each run.
 */
export const VERIFY_DIR = resolve(REPO_ROOT, ".recipes-verify");

/** The app `recipes:verify` creates. Its name is the new package's name. */
export const VERIFY_APP = resolve(VERIFY_DIR, "my-app");
