import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { credits } from "./build/credits.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), credits()],
});
