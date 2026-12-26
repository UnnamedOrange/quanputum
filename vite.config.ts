import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { credits } from "./build/credits.ts";
import { problemSummaries } from "./build/problems.ts";

const runtime = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    credits(),
    problemSummaries(),
    viteStaticCopy({
      targets: [
        ...runtime.map((file) => ({
          src: "node_modules/pyodide/" + file,
          dest: "python",
          rename: { stripBase: true as const },
        })),
        {
          src: "node_modules/mathjax/tex-svg.js",
          dest: "mathjax",
          rename: { stripBase: true, name: "tex-svg.js" },
        },
        {
          src: "node_modules/mathjax/input/tex/extensions/*.js",
          dest: "mathjax/input/tex/extensions",
          rename: { stripBase: true },
        },
        ...["bbm", "bboldx", "dsfont", "mhchem"].map((name) => ({
          src:
            "node_modules/@mathjax/mathjax-" + name + "-font-extension/svg.js",
          dest: "mathjax/fonts/mathjax-" + name + "-font-extension",
          rename: { stripBase: true as const },
        })),
        {
          src: "node_modules/@mathjax/mathjax-newcm-font/svg/dynamic/*.js",
          dest: "mathjax/fonts/mathjax-newcm-font/svg/dynamic",
          rename: { stripBase: true },
        },
        {
          src: "node_modules/mathjax/sre/speech-worker.js",
          dest: "mathjax/sre",
          rename: { stripBase: true },
        },
        {
          src: "node_modules/mathjax/sre/mathmaps/*.json",
          dest: "mathjax/sre/mathmaps",
          rename: { stripBase: true },
        },
        {
          src: "node_modules/mathjax/ui/safe.js",
          dest: "mathjax/ui",
          rename: { stripBase: true },
        },
      ],
    }),
  ],
});
