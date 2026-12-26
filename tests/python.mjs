import { readFile } from "node:fs/promises";
import { loadPyodide } from "pyodide";
import { gates, limits } from "../src/quantum/gates.ts";

const bridge = await readFile(
  new URL("../src/python/bridge.py", import.meta.url),
  "utf8",
);
const py = await loadPyodide();
export function run(source, widths) {
  py.globals.set("config", JSON.stringify([gates, limits, widths]));
  py.globals.set("source", source);
  return JSON.parse(py.runPython(bridge));
}
