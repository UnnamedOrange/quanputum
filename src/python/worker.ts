import { gates, limits } from "../quantum/gates.ts";
import bridge from "./bridge.py?raw";

self.onmessage = async ({ data: { base, source, widths, language } }) => {
  try {
    const { loadPyodide }: typeof import("pyodide") = await import(
      /* @vite-ignore */ base + "pyodide.mjs"
    );
    const py = await loadPyodide({
      indexURL: base,
      jsglobals: Object.create(null),
      stdin: () => null,
    });
    py.globals.set("source", source);
    py.globals.set("language", language);
    py.globals.set("config", JSON.stringify([gates, limits, widths]));
    self.postMessage({ ready: true });
    self.postMessage(JSON.parse(py.runPython(bridge)));
  } catch (e) {
    self.postMessage({
      status: "system-error",
      error: String(e).slice(-1000),
      output: "",
    });
  }
};
