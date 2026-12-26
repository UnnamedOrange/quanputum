import { readdir } from "node:fs/promises";
import { catalog } from "../src/problems/model.ts";

// Discover source files independently of the catalog bundled by Vite.
const directory = new URL("../src/problems/bank/", import.meta.url);
const entries = [];
for (const file of await readdir(directory)) {
  if (file.endsWith(".ts"))
    entries.push((await import(new URL(file, directory).href)).default);
}
export const bank = catalog(entries);
