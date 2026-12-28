import { BookOpen, ChevronRight, FlaskConical, Lightbulb } from "lucide-react";
import { useState } from "react";
import { Difficulty, Star } from "../components/Common";
import { Formula } from "../components/Formula";
import { useLanguage } from "../language";
import { TaskStudies } from "../learning/StudyLinks";
import { numberOf } from "../problems";
import { program, type Problem, type ProblemText } from "../problems/model";
import { BasisDemo } from "./BasisDemo";
import { Constraints } from "./Constraints";
import "./discovery.css";
import { Explore } from "./Explore";
import { FirstGates } from "./FirstGates";
import { GateDemo } from "./GateDemo";
import { Interference } from "./Interference";
import { LessonText, Review } from "./Lesson";

function Concept({ copy, problem }: { copy: ProblemText; problem?: Problem }) {
  const { t } = useLanguage();
  const gate = problem?.introduces?.[0];
  const { question, context, idea } = copy.concept;
  return (
    <div className="concept">
      <h3>
        <FlaskConical />
        <LessonText>{question}</LessonText>
      </h3>
      {problem && <TaskStudies exercise={problem.id} />}
      {problem && (
        <p className="experiment">
          <strong>{t("验证", "Verify")}</strong>{" "}
          <LessonText>{copy.concept.experiment}</LessonText>
        </p>
      )}
      {(gate === "x" || gate === "id") && <FirstGates lesson={gate} />}
      {gate === "h" && <BasisDemo />}
      {problem?.walkthrough === "interference" && (
        <Interference problem={problem} />
      )}
      {problem &&
        problem.introduces &&
        gate !== "x" &&
        gate !== "id" &&
        gate !== "h" && (
          <GateDemo operation={problem.introduces} cases={problem.cases} />
        )}
      {problem?.explore && (
        <Explore config={problem.explore} cases={problem.cases} />
      )}
      <details
        className="derivation"
        open={
          problem === undefined ||
          (!problem?.introduces && !problem?.walkthrough && !problem?.explore)
        }
      >
        <summary>{t("为什么会这样？", "Why does this happen?")}</summary>
        <p>
          <LessonText>{context}</LessonText>
        </p>
        <p>
          <LessonText>{idea}</LessonText>
        </p>
        {problem?.equation && (
          <div className="equation">
            <Formula>{"$$" + problem.equation + "$$"}</Formula>
          </div>
        )}
      </details>
    </div>
  );
}

export function Task({
  problem,
  replace,
}: {
  problem: Problem;
  replace: (s: string) => void;
}) {
  const { t, text } = useLanguage();
  const copy = text(problem);
  const [tab, setTab] = useState(0);
  const [hintCount, setHints] = useState(0);
  const solution = program(problem.solution);
  return (
    <section className="panel task">
      <div className="tabs row">
        {[t("题目", "Problem"), t("提示", "Hints"), t("解析", "Solution")].map(
          (name, i) => (
            <button aria-pressed={tab === i} key={i} onClick={() => setTab(i)}>
              {name}
            </button>
          ),
        )}
        <Star id={problem.id} />
      </div>
      <div className="statement">
        <h2>
          <span className="serial mono">{numberOf(problem)}</span> {copy.title}
        </h2>
        <div className="row labels">
          <Difficulty level={problem.level} />
          {copy.tags.map((name) => (
            <span key={name} className="tag">
              {name}
            </span>
          ))}
        </div>
        {tab === 0 && (
          <>
            <h3>
              <BookOpen />
              {t("本题要求", "Your task")}
            </h3>
            <p>
              <LessonText>{copy.task}</LessonText>
            </p>
            <Constraints problem={problem} />
            <Concept copy={copy} problem={problem} />
            <div className="self-check">
              <strong>{t("自测", "Self-check")}</strong>
              <p>
                <LessonText>{copy.check.question}</LessonText>
              </p>
              <details>
                <summary>{t("查看答案", "Check your answer")}</summary>
                <p>
                  <LessonText>{copy.check.answer}</LessonText>
                </p>
              </details>
            </div>
            <details className="requirements">
              <summary>{t("提交要求", "Submission")}</summary>
              <p>
                <Formula>
                  {t(
                    String.raw`实现 solve(n)，返回测量前的 QuantumCircuit。评测器准备输入态，$q_0$ 为最低位。每个用例要求保真度 $F\ge 1-10^{-8}$，整体相位不影响判定。`,
                    String.raw`Implement solve(n) and return a QuantumCircuit before measurement. The judge prepares the input with $q_0$ as the least significant bit. Each case requires fidelity $F\ge 1-10^{-8}$ up to global phase.`,
                  )}
                </Formula>
              </p>
            </details>
            <button className="link" onClick={() => setTab(1)}>
              <Lightbulb />
              {t("查看提示", "View hints")}
              <ChevronRight />
            </button>
          </>
        )}
        {tab === 1 && (
          <>
            <Concept copy={copy} />
            <Review problem={problem} />
            {copy.hints.slice(0, hintCount).map((hint, i) => (
              <div className="clue" key={i}>
                <strong>
                  {t("提示", "Hint")} {i + 1}
                </strong>
                <p>
                  <LessonText>{hint}</LessonText>
                </p>
              </div>
            ))}
            {hintCount < copy.hints.length ? (
              <button
                className="secondary"
                onClick={() => setHints(hintCount + 1)}
              >
                <Lightbulb />
                {t("展开提示", "Reveal hint")} {hintCount + 1} /{" "}
                {copy.hints.length}
              </button>
            ) : (
              <button className="link" onClick={() => setTab(2)}>
                {t("查看解析", "View solution")}
                <ChevronRight />
              </button>
            )}
          </>
        )}
        {tab === 2 && (
          <>
            {copy.explanation.map((s, i) => (
              <p key={i}>
                <LessonText>{s}</LessonText>
              </p>
            ))}
            <h3>{t("参考实现", "Reference implementation")}</h3>
            <pre>{solution}</pre>
            <button className="secondary" onClick={() => replace(solution)}>
              {t("载入编辑器", "Load in editor")}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
