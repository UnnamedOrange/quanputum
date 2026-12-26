import type { Language } from "../identity";
import type { Path } from "../routes";

export type Change = Record<
  Language,
  { title: string; description: string }
> & {
  href?: Path;
};

const files = import.meta.glob<Change[]>("./entries/*.ts", {
  eager: true,
  import: "default",
});

export const changelog = Object.keys(files)
  .sort()
  .reverse()
  .map((path) => ({
    date: path.slice("./entries/".length, -".ts".length),
    changes: files[path],
  }));
