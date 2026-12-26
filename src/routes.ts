export const paths = {
  home: "#/",
  guide: "#/docs",
  settings: "#/settings",
  lab: "#/lab",
  problems: "#/problems",
  history: "#/history",
  changelog: "#/changelog",
} as const;

type Section = (typeof paths)[keyof typeof paths];

const parents = {
  learn: paths.lab,
  lab: paths.lab,
  problem: paths.problems,
  submission: paths.history,
} as const satisfies Record<string, Section>;

type Detail = keyof typeof parents;

export type Route =
  | { section: Section; id?: never }
  | { section: (typeof parents)[Detail]; id: string };

export function detailPath(kind: Detail, id: string) {
  return `#/${kind}/${id}` as const;
}

export type Path = Section | ReturnType<typeof detailPath>;

export function resolveRoute(hash: string): Route | undefined {
  if (!hash || hash === "#") return { section: paths.home };
  for (const section of Object.values(paths)) {
    if (hash === section || (section !== paths.home && hash === section + "/"))
      return { section };
  }
  const match = /^#\/([^/]+)\/([a-z0-9-]{1,128})\/?$/i.exec(hash);
  if (!match) return;
  const [, kind, id] = match;
  for (const [name, section] of Object.entries(parents)) {
    if (name === kind) return { section, id };
  }
}
