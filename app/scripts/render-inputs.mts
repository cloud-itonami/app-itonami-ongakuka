// Fetches the inputs of the static about page (see build.mjs) at fixed commits into ../.cache/render-inputs/, so a
// clean clone builds the same page. The design system lives in the kotoba repository since kotoba-lang/kotoba took it over.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";

/** kotoba and kbb's engine as of 2026-11-23, the day of the first published build. */
export const RENDER_INPUTS = [
  {
    repo: "kotoba",
    commit: "889239dc972a868ee9e824517aad07c343972e7d",
    paths: ["/bin/", "/lib/kotoba.text/", "/lib/kotoba.html/", "/lib/kotoba.css/", "/lib/kotoba.jpGoDigitalDesignSystem/"],
  },
  { repo: "org-babashka-nbb", commit: "1675e6aab65d5a99e37840cc5012bc2eca6f4a07", paths: ["/*"] },
] as const;

export function fetchRenderInputs(root = fileURLToPath(new URL("../../.cache/render-inputs/", import.meta.url))): void {
  for (const { repo, commit, paths } of RENDER_INPUTS) {
    const dir = join(root, repo);
    mkdirSync(dir, { recursive: true });
    const git = (...args: string[]) => execFileSync("git", ["-C", dir, ...args], { stdio: ["ignore", "ignore", "inherit"] });
    git("init", "-q");
    git("sparse-checkout", "set", "--no-cone", ...paths);
    git("config", "remote.origin.url", `https://github.com/kotoba-lang/${repo}.git`);
    git("config", "remote.origin.promisor", "true");
    git("config", "remote.origin.partialclonefilter", "blob:none");
    git("fetch", "-q", "--depth=1", "--filter=blob:none", "origin", commit);
    git("checkout", "-q", "--detach", commit);
    console.log(`${repo} ${commit}`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) fetchRenderInputs();
