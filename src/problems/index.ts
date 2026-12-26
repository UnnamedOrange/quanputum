import { compareProblems, type Problem, type Summary } from "./model.ts";

const entries = import.meta.glob<Summary>("./bank/*.ts", {
  query: "?summary",
  eager: true,
  import: "default",
});
const details = import.meta.glob<Problem>("./bank/*.ts", { import: "default" });
export const problems = Object.entries(entries)
  .map(([file, p]) => {
    // React's use() must receive the same promise across suspended renders.
    let lesson: Promise<Problem> | undefined;
    return { ...p, load: () => (lesson ??= details[file]()) };
  })
  .sort(compareProblems);
export const problemsById = new Map(problems.map((p) => [p.id, p]));
export const lessonsByGate = new Map(
  problems.flatMap((p) =>
    p.introduces ? [[p.introduces[0], p] as const] : [],
  ),
);
const numbers = new Map(
  problems.map((p, i) => [p.id, String(i + 1).padStart(3, "0")]),
);

export function numberOf(problem: Summary) {
  return numbers.get(problem.id);
}
