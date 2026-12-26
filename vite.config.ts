import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { credits } from "./build/credits.ts";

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
    viteStaticCopy({
      targets: [
        ...runtime.map((file) => ({
          src: "node_modules/pyodide/" + file,
          dest: "python",
          rename: { stripBase: true as const },
        })),
      ],
    }),
  ],
});
