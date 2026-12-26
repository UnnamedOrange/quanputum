import {
  gates,
  limits,
  validate,
  type Circuit,
  type Operation,
} from "../quantum/gates.ts";
import { probability, type State } from "../quantum/simulator.ts";
import {
  active,
  interrupt,
  type CaseRecord,
  type Submission,
} from "../submissions/queue.ts";
import { phases } from "../submissions/verdict.ts";
import { fontSizes, themes, type Preferences } from "./model.ts";

export interface Draft {
  id: string;
  source: string;
  lab?: { initial: string; width: number };
}
export interface Archive {
  format: "quanputum";
  version: 1;
  createdAt: number;
  preferences: Preferences;
  last: string;
  stars: string[];
  solved: string[];
  studies?: string[];
  drafts: Draft[];
  submissions: Submission[];
}

function check(valid: unknown): asserts valid {
  if (!valid) throw Error("Invalid quanputum archive.");
}
function id(value: unknown) {
  return typeof value === "string" && /^[a-z][a-z0-9-]{0,127}$/.test(value);
}
function time(value: number) {
  return Number.isSafeInteger(value) && value >= 0 && value <= 8640000000000000;
}
function code(value: unknown) {
  return typeof value === "string" && value.length <= limits.characters;
}
function validDraft({ id: name, source, lab }: Draft) {
  if (!id(name) || !code(source)) return false;
  if (!name.startsWith("lab-")) return lab === undefined;
  return (
    lab != null &&
    code(lab.initial) &&
    Number.isInteger(lab.width) &&
    lab.width >= 1 &&
    lab.width <= limits.qubits
  );
}
function distinct<T>(values: T[]) {
  return new Set(values).size === values.length;
}
function circuit(value: Circuit, width: number) {
  check(value.width === width);
  validate(value);
}
function state(amplitudes: State, width: number) {
  check(Array.isArray(amplitudes) && amplitudes.length === 2 ** width);
  let norm = 0;
  for (const v of amplitudes) {
    check(Array.isArray(v) && v.length === 2 && v.every(Number.isFinite));
    norm += probability([v[0], v[1]]);
  }
  check(Math.abs(norm - 1) < 1e-8);
}
function operations(ops: readonly Operation[], width: number) {
  validate({ width, ops });
}

function testCase(record: CaseRecord) {
  const { example, status, outcome, error, line, pythonMs } = record;
  check(phases.includes(status) && !active(status));
  const { width, basis, name, prepare, target } = example;
  operations(prepare, width);
  operations(target, width);
  check(
    typeof name === "string" &&
      name.length <= 1024 &&
      Number.isInteger(basis) &&
      basis >= 0 &&
      basis < 2 ** width,
  );
  check(line === undefined || (Number.isSafeInteger(line) && line > 0));
  check(pythonMs === undefined || (Number.isFinite(pythonMs) && pythonMs >= 0));
  if (error !== undefined)
    check(
      typeof error === "string" ||
        (typeof error.zh === "string" && typeof error.en === "string"),
    );
  if (status !== "accepted" && status !== "wrong") {
    check(!outcome);
    return;
  }
  check(outcome && error === undefined);
  circuit(outcome.circuit, width);
  state(outcome.expected, width);
  state(outcome.actual, width);
  check(
    Number.isFinite(outcome.score) && outcome.score >= 0 && outcome.score <= 1,
  );
  const { reason } = outcome;
  if (status === "accepted") check(!reason);
  else {
    check(reason);
    switch (reason.kind) {
      case "required":
        check(
          typeof reason.name === "string" && Object.hasOwn(gates, reason.name),
        );
        break;
      case "gate":
        check(typeof reason.name === "string");
        break;
      case "connection":
        operations([reason.op], width);
        break;
      case "budget":
        check(Number.isInteger(reason.count) && Number.isInteger(reason.limit));
        break;
      case "state":
        break;
      default:
        throw Error("Invalid violation.");
    }
  }
  outcome.example = example;
}
function submission(item: Submission) {
  check(typeof item.id === "string" && /^[\da-z-]{1,128}$/i.test(item.id));
  check(
    id(item.problem) &&
      time(item.time) &&
      code(item.source) &&
      typeof item.output === "string" &&
      typeof item.device === "string",
  );
  check(
    phases.includes(item.status) &&
      !active(item.status) &&
      Array.isArray(item.cases) &&
      item.cases.length,
  );
  item.cases.forEach(testCase);
  if (item.status !== "cancelled" && item.status !== "interrupted")
    check(
      item.status ===
        (item.cases.find((c) => c.status !== "accepted")?.status ?? "accepted"),
    );
}

// A backup is data only. Importing never resumes a job or executes a draft.
export function exportArchive(
  data: Omit<Archive, "format" | "version" | "createdAt">,
): Archive {
  return {
    ...data,
    format: "quanputum",
    version: 1,
    createdAt: Date.now(),
    // Storage key enumeration order can change across browser profiles.
    drafts: [...data.drafts].sort((a, b) => a.id.localeCompare(b.id, "en")),
    submissions: data.submissions.map((s) =>
      active(s.status) ? interrupt(s, "interrupted") : s,
    ),
  };
}

export function parseArchive(json: string): Archive {
  const data: Archive = JSON.parse(json);
  check(
    data.format === "quanputum" && data.version === 1 && time(data.createdAt),
  );
  const prefs = data.preferences;
  check(
    (prefs.language === "zh" || prefs.language === "en") &&
      themes.includes(prefs.theme) &&
      fontSizes.includes(prefs.fontSize) &&
      typeof prefs.wrap === "boolean" &&
      Number.isInteger(prefs.labWidth) &&
      prefs.labWidth >= 1 &&
      prefs.labWidth <= limits.qubits,
  );
  check(data.last === "" || id(data.last));
  for (const list of [
    data.stars,
    data.solved,
    data.studies === undefined ? [] : data.studies,
  ])
    check(Array.isArray(list) && list.every(id) && distinct(list));
  check(
    Array.isArray(data.drafts) &&
      data.drafts.every(validDraft) &&
      distinct(data.drafts.map((d) => d.id)),
  );
  check(
    Array.isArray(data.submissions) &&
      distinct(data.submissions.map((s) => s.id)),
  );
  data.submissions.forEach(submission);
  return data;
}

export function mergeDrafts(
  local: Draft[],
  incoming: Draft[],
  overwrite: boolean,
) {
  const existing = new Map(local.map((d) => [d.id, d]));
  const conflicts = incoming.filter((d) => {
    const old = existing.get(d.id);
    return (
      old &&
      (old.source !== d.source ||
        old.lab?.width !== d.lab?.width ||
        old.lab?.initial !== d.lab?.initial)
    );
  });
  const replace = new Set(overwrite ? conflicts.map((d) => d.id) : []);
  const changes = incoming.filter(
    (d) => !existing.has(d.id) || replace.has(d.id),
  );
  return { conflicts, changes };
}
