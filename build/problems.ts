import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { normalizePath, type Plugin } from "vite";
import { summarize, type Problem } from "../src/problems/model.ts";

// Keep the statements, cases and reference circuits in the per-problem chunks.
// In development Vite serves the original modules and tracks file additions.
export function problemSummaries(): Plugin {
  const suffix = "?summary";
  const bank = normalizePath(resolve("src/problems/bank")) + "/";
  return {
    name: "quanputum:problem-summaries",
    apply: "build",
    enforce: "pre",
    async load(id) {
      if (!id.startsWith(bank) || !id.endsWith(".ts" + suffix)) return;
      const file = id.slice(0, -suffix.length);
      this.addWatchFile(file);
      const { default: problem } = (await import(pathToFileURL(file).href)) as {
        default: Problem;
      };
      return "export default " + JSON.stringify(summarize(problem));
    },
  };
}
