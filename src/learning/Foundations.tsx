import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  ListTree,
  Orbit,
} from "lucide-react";
import { useEffect } from "react";
import { Formula } from "../components/Formula";
import { OpenCircuit } from "../lab/OpenCircuit";
import { useLanguage } from "../language";
import { numberOf, problemsById } from "../problems";
import { chapterNumber } from "../problems/course";
import { detailPath, paths } from "../routes";
import { save } from "../storage";
import type { CircuitAction } from "../workspace/CircuitAction";
import { CircuitComparison } from "../workspace/Explore";
import { FirstGates } from "../workspace/FirstGates";
import { Interference } from "../workspace/Interference";
import "../workspace/discovery.css";
import { Coordinates } from "./Coordinates";
import {
  MixtureExperiment,
  PairExperiment,
  PhaseExperiment,
  RotationExperiment,
  VectorExperiment,
} from "./Experiments";
import { Prediction } from "./Prediction";
import { Readout } from "./Readout";
import "./foundations.css";
import { nextStep, studyNumber } from "./path";
import { principles } from "./principles";
import { studyLocation, useStudies } from "./progress";
import { protocols } from "./protocols";
import type { Topic } from "./topics";

function Scene({ id }: { id: Topic["id"] }) {
  const action: CircuitAction = (circuit, note) => (
    <OpenCircuit topic={id} circuit={circuit} note={note} />
  );
  switch (id) {
    case "readout":
      return <Readout action={action} />;
    case "contrast":
      return <FirstGates action={action} lesson="recover" />;
    case "coordinates":
      return <Coordinates action={action} />;
    case "vector":
      return <VectorExperiment action={action} />;
    case "flip":
      return <FirstGates action={action} lesson="x" />;
    case "balance":
      return <FirstGates action={action} lesson="h" />;
    case "interference":
      return <Interference action={action} />;
    case "mixture":
      return <MixtureExperiment action={action} />;
    case "phase":
      return <PhaseExperiment action={action} />;
    case "pair":
      return <PairExperiment action={action} />;
    case "rotation":
      return <RotationExperiment action={action} />;
    default: {
      const config = protocols[id];
      return (
        <CircuitComparison
          action={action}
          inputs={config.inputs}
          config={config}
        />
      );
    }
  }
}

export function Foundations({ topic }: { topic: Topic }) {
  const { t, text, chapter } = useLanguage();
  const { completed, finish } = useStudies();
  useEffect(() => {
    save("last", studyLocation(topic));
  }, [topic]);
  const { group, previous, next } = nextStep(topic);
  const content = principles[topic.id];
  const { check, derivation } = content;
  const exercise = problemsById.get(topic.exercise)!;
  const practice = detailPath("problem", exercise.id);
  const number = numberOf(exercise);
  const unit = chapterNumber(exercise.chapter);
  return (
    <div className="lab-grid foundations">
      <aside className="lab-rail study-lab">
        <section className="panel">
          <nav
            className="lab-bar study-nav"
            aria-label={t("课程导航", "Course navigation")}
          >
            <a className="row" href={detailPath("lab", "experiments")}>
              <ListTree />
              {t("实验目录", "Experiments")}
            </a>
            <a className="link" href={paths.home}>
              {t("学习路径", "Learning path")}
              <ArrowRight />
            </a>
          </nav>
          <div className="lab-body">
            <div className="study-label">
              {t("第 " + unit + " 章", "Chapter " + unit)} ·{" "}
              {chapter(exercise.chapter)}
            </div>
            <h2 className="study-title">{t(topic.title[0], topic.title[1])}</h2>
            <p className="study-question">
              <Formula>{t(...content.question)}</Formula>
            </p>
          </div>
        </section>
        {group.length > 1 && (
          <nav
            className="panel study-index"
            aria-label={t("本组实验", "In this sequence")}
          >
            <div className="lab-list">
              {group.map((item) => (
                <a
                  key={item.id}
                  href={detailPath("learn", item.id)}
                  aria-current={item.id === topic.id ? "page" : undefined}
                >
                  {completed.has(item.id) ? (
                    <Check
                      className="success"
                      aria-label={t("已完成", "Complete")}
                    />
                  ) : (
                    <span className="mono">{studyNumber(item)}</span>
                  )}
                  {t(item.title[0], item.title[1])}
                </a>
              ))}
            </div>
          </nav>
        )}
      </aside>
      <div className="lab-main">
        <Prediction check={check} />
        <section className="study-bench panel">
          <h2 className="lab-bar">
            <Orbit />
            {t("实验", "Experiment")} {studyNumber(topic)}
          </h2>
          <p className="try-it">
            <Formula>{t(...content.tryIt)}</Formula>
          </p>
          <Scene id={topic.id} />
        </section>
        <section className="study-content panel">
          <section className="study-reading">
            <h2>{t("怎样解释这些结果？", "What explains the results?")}</h2>
            <p>
              <Formula>{t(...content.observation)}</Formula>
            </p>
            {content.equation && (
              <div className="equation">
                <Formula>{"$$" + content.equation + "$$"}</Formula>
              </div>
            )}
            <p>
              <Formula>{t(...content.reasoning)}</Formula>
            </p>
            {derivation && (
              <details className="study-derivation">
                <summary>{t(...derivation.question)}</summary>
                <p>
                  <Formula>{t(...derivation.text)}</Formula>
                </p>
                <Formula>{"$$" + derivation.equation + "$$"}</Formula>
              </details>
            )}
          </section>
          <a className="link apply-study" href={practice}>
            <Code2 />
            {t("编程练习", "Exercise")} {number} · {text(exercise).title}
            <ArrowRight />
          </a>
          <div className="study-step">
            {previous && (
              <a className="link" href={detailPath("learn", previous.id)}>
                <ArrowLeft />
                {t("上一步", "Back")}
              </a>
            )}
            <a
              className="primary"
              href={next ? detailPath("learn", next.id) : practice}
              onClick={() => finish(topic)}
            >
              {next
                ? t("完成，下一步", "Finish and continue")
                : t("完成，进入练习", "Finish and code")}
              <ArrowRight />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
