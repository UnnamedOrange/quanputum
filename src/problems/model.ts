import {
  gates,
  ket,
  limits,
  validate,
  type Gate,
  type Operation,
} from "../quantum/gates.ts";
import { chapterNumber, type ChapterId } from "./course.ts";

export const levels = ["简单", "中等", "困难"] as const;

export interface Example {
  name: string;
  width: number;
  basis: number;
  prepare: readonly Operation[];
  target: readonly Operation[];
}

export interface Exploration {
  display?: "register";
  /** Case names select a preparation. Target circuits are never run here. */
  inputs: string[];
  options: { label: string | [string, string]; ops: readonly Operation[] }[];
  focus: [string, string];
}

export function explorationInputs(explore: Exploration, cases: Example[]) {
  return explore.inputs.map((name) => {
    const matches = cases.filter((c) => c.name === name);
    if (matches.length !== 1) throw Error("实验输入缺失或重名：" + name);
    return matches[0];
  });
}

function validPair(pair: [string, string]) {
  return (
    pair?.length === 2 && pair.every((s) => typeof s === "string" && s.trim())
  );
}

function checkExploration(problem: Problem) {
  const { explore } = problem;
  if (!explore) return;
  const inputs = explorationInputs(explore, problem.cases);
  if (
    problem.walkthrough ||
    problem.introduces ||
    !inputs.length ||
    new Set(inputs).size !== inputs.length ||
    !explore.options.length ||
    !validPair(explore.focus)
  )
    throw Error("对照实验配置无效：" + problem.id);
  const used = [new Set<string>(), new Set<string>()];
  for (const { label, ops } of explore.options) {
    const names: [string, string] =
      typeof label === "string" ? [label, label] : label;
    if (
      !validPair(names) ||
      names.some((name, i) => used[i].has(name)) ||
      !ops.length
    )
      throw Error("对照实验选项无效：" + problem.id);
    names.forEach((name, i) => used[i].add(name));
    for (const { width } of inputs) validate({ width, ops });
  }
}

export interface Concept {
  question: string;
  context: string;
  idea: string;
  experiment: string;
}

export interface ProblemText {
  title: string;
  tags: string[];
  goal: string;
  task: string;
  concept: Concept;
  check: { question: string; answer: string };
  hints: string[];
  explanation: string[];
}

export interface Problem extends ProblemText {
  en: ProblemText;
  id: string;
  order: number;
  chapter: ChapterId;
  review?: string;
  walkthrough?: "interference";
  explore?: Exploration;
  /** A dedicated lesson requires exactly one use of this gate. */
  introduces?: Operation;
  level: (typeof levels)[number];
  equation?: string;
  solution: string;
  starter?: string;
  allowed: Gate[];
  connections?: Operation[];
  budget: number;
  cases: Example[];
}

function heading({ title, tags, goal }: ProblemText) {
  return { title, tags, goal };
}

export function summarize(problem: Problem) {
  const { id, order, chapter, level, introduces, allowed } = problem;
  return {
    id,
    order,
    chapter,
    level,
    ...(introduces ? { introduces } : {}),
    allowed,
    ...heading(problem),
    en: heading(problem.en),
  };
}

export type Summary = ReturnType<typeof summarize>;

export function compareProblems(a: Summary, b: Summary) {
  return (
    chapterNumber(a.chapter) - chapterNumber(b.chapter) || a.order - b.order
  );
}

export function gateLesson(introduces: Operation) {
  return { introduces, allowed: [introduces[0]], budget: 1 };
}

export function state(
  width: number,
  target: readonly Operation[],
  basis = 0,
  prepare: readonly Operation[] = [],
  name = ket(basis, width),
): Example {
  return { width, basis, prepare, target, name };
}

// Basis columns determine the unitary up to one phase per column.
// A full-support input ties the column phases together.
export function transform(width: number, target: readonly Operation[]) {
  if (!Number.isInteger(width) || width < 1 || width > 5)
    throw Error("全基测试支持 1 至 5 比特。");
  return [
    ...Array.from({ length: 2 ** width }, (_, basis) =>
      state(width, target, basis),
    ),
    state(
      width,
      target,
      0,
      Array.from({ length: width }, (_, q) => ["h", q] as const),
      `|${"+".repeat(width)}⟩`,
    ),
  ];
}

export function program(body = "# 在此构建电路") {
  return [
    "from math import pi",
    "from qiskit import QuantumCircuit",
    "",
    "",
    "def solve(n):",
    "    qc = QuantumCircuit(n)",
    ...body.split("\n").map((line) => "    " + line),
    "    return qc",
    "",
  ].join("\n");
}

export function widthsOf({ cases }: Problem) {
  return [...new Set(cases.map((c) => c.width))];
}

function hasContent(copy: ProblemText) {
  return (
    copy?.hints.length >= 2 &&
    copy.explanation.length >= 2 &&
    copy.tags.length &&
    [
      copy.title,
      copy.goal,
      copy.task,
      copy.check?.question,
      copy.check?.answer,
      copy.concept?.question,
      copy.concept?.context,
      copy.concept?.idea,
      copy.concept?.experiment,
      ...copy.hints,
      ...copy.explanation,
      ...copy.tags,
    ].every((s) => typeof s === "string" && s.trim().length > 0)
  );
}

export function catalog(entries: Problem[]) {
  const ids = new Set<string>(),
    orders = new Set<string>();
  for (const p of entries) {
    const key = p.chapter + "." + p.order;
    if (
      !/^[a-z][a-z0-9-]{0,127}$/.test(p.id) ||
      p.id === "lab" ||
      ids.has(p.id) ||
      orders.has(key) ||
      !chapterNumber(p.chapter) ||
      !Number.isInteger(p.order) ||
      p.order < 1
    )
      throw Error("题号或章节无效：" + p.id);
    ids.add(p.id);
    orders.add(key);
    if (
      !p.cases.length ||
      new Set(p.allowed).size !== p.allowed.length ||
      !hasContent(p) ||
      !hasContent(p.en) ||
      !levels.includes(p.level) ||
      !p.solution.trim() ||
      !p.allowed.length ||
      !p.allowed.every((name) => Object.hasOwn(gates, name)) ||
      !Number.isInteger(p.budget) ||
      p.budget < 1 ||
      p.budget > limits.gates
    )
      throw Error("题目配置不完整：" + p.id);
    for (const { width, prepare, target, basis, name } of p.cases) {
      if (!name.trim() || name.length > 1024)
        throw Error("用例名称无效：" + p.id);
      validate({ width, ops: prepare });
      if (p.connections) validate({ width, ops: p.connections });
      validate({ width, ops: target });
      if (!Number.isInteger(basis) || basis < 0 || basis >= 2 ** width)
        throw Error("输入基态无效：" + p.id);
    }
  }
  const ordered = [...entries].sort(compareProblems);
  const seen = new Set<string>();
  const lessons = new Set<Gate>();
  for (const p of ordered) {
    if (p.review !== undefined && !seen.has(p.review))
      throw Error("回顾题必须排在本题之前：" + p.id);
    if (
      p.walkthrough !== undefined &&
      (p.walkthrough !== "interference" ||
        p.introduces ||
        !p.allowed.includes("h") ||
        p.cases.some(
          ({ width, prepare }) =>
            width !== 1 || prepare.length !== 1 || prepare[0][0] !== "h",
        ))
    )
      throw Error("干涉演示要求 H 制备的单比特输入：" + p.id);
    if (p.introduces) {
      const gate = p.introduces[0];
      for (const { width } of p.cases) validate({ width, ops: [p.introduces] });
      if (
        lessons.has(gate) ||
        p.allowed.length !== 1 ||
        p.allowed[0] !== gate ||
        p.budget !== 1
      )
        throw Error("单门练习配置无效：" + p.id);
      lessons.add(gate);
    }
    checkExploration(p);
    seen.add(p.id);
  }
  return ordered;
}

export function nextLesson(
  bank: readonly Summary[],
  solved: readonly string[],
  from?: string,
) {
  const done = new Set(solved);
  const start = bank.findIndex((p) => p.id === from);
  const remaining = (p: Summary) => !done.has(p.id);
  return (
    bank.find((p, i) => i >= start && remaining(p)) ?? bank.find(remaining)
  );
}
