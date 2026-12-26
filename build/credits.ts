import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
const notice = "THIRD-PARTY-NOTICES.txt";

function read(path: string) {
  return readFileSync(path, "utf8").replaceAll("\r\n", "\n").trim();
}

function notices() {
  const lock = JSON.parse(read("package-lock.json")) as {
    packages: Record<
      string,
      { version: string; dev?: boolean; devOptional?: boolean }
    >;
  };
  const sections = [
    "quanputum.com — Third-party notices\n\nEach dependency retains its own license. MITNC-1.0 applies only to original project material.",
  ];
  for (const [dir, pkg] of Object.entries(lock.packages)) {
    if (!dir || pkg.devOptional || (pkg.dev && dir !== "node_modules/vite"))
      continue;
    const name = dir.split("node_modules/").at(-1)!;
    const path = join("licenses/npm", name + "@" + pkg.version + ".txt");
    const text = read(path);
    if (!text.includes(name + " " + pkg.version))
      throw Error("Missing license for " + name);
    sections.push(text);
  }
  return sections.join("\n\n" + "=".repeat(72) + "\n\n") + "\n";
}

export function credits(): Plugin {
  return {
    name: "third-party-notices",
    configureServer(server) {
      server.middlewares.use("/" + notice, (_req, res) => {
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(notices());
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: notice, source: notices() });
      this.emitFile({
        type: "asset",
        fileName: "LICENSE.txt",
        source: read("LICENSE") + "\n",
      });
    },
  };
}
