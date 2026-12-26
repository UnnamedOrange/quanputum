import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  FlaskConical,
  Orbit,
} from "lucide-react";
import { Fragment, useState } from "react";
import { Difficulty, Star, Status } from "./components/Common";
import { Formula } from "./components/Formula";
import { Verdict } from "./components/Verdict";
import "./home.css";
import { useLanguage } from "./language";
import { StudyLinks } from "./learning/StudyLinks";
import { useLearningPlace, useStudies } from "./learning/progress";
import { topics } from "./learning/topics";
import { numberOf, problems, problemsById } from "./problems";
import {
  chapterNumber,
  chapters,
  stages,
  type ChapterId,
} from "./problems/course";
import { levels } from "./problems/model";
import { detailPath, paths } from "./routes";
import { useJournal } from "./submissions/journal";

export function Home() {
  const { t, text, chapter, topic } = useLanguage();
  const { solved, attempts, loaded } = useJournal();
  const { completed: finished } = useStudies();
  const { last, study } = useLearningPlace();
  const [selection, setOpen] = useState<ChapterId[]>();
  if (!loaded) return <main className="wrap" aria-busy="true" />;
  const completed = new Set(solved);
  const attempted = new Set(attempts.map((attempt) => attempt.problem));
  const done = problems.filter((p) => completed.has(p.id)).length;
  const current = problemsById.get(study?.exercise ?? last);
  const open = selection ?? [current?.chapter ?? chapters[0].id];
  const expanded = open.length === chapters.length;
  const toggleLabel = expanded
    ? t("全部收起", "Collapse all")
    : t("全部展开", "Expand all");
  const ratio = Math.round((done / problems.length) * 100);
  return (
    <main className="wrap">
      <div className="row section-title">
        <h1>{t("学习路径", "Learning path")}</h1>
        <a className="experiments-link" href={detailPath("lab", "experiments")}>
          <Orbit />
          {t("实验目录", "Experiments")}
        </a>
        <button
          className="link"
          aria-label={toggleLabel}
          onClick={() => setOpen(expanded ? [] : chapters.map((c) => c.id))}
        >
          <span>{toggleLabel}</span>
          {expanded ? <ChevronsDownUp /> : <ChevronsUpDown />}
        </button>
      </div>
      <div className="home-grid">
        <section>
          {stages.map((stage, i) => (
            <section key={stage.en} className="course-stage">
              <h2 className="row">
                <span>{t(`阶段 ${i + 1}`, `Stage ${i + 1}`)}</span>
                {t(stage.title, stage.en)}
              </h2>
              <div className="panel">
                {stage.chapters.map(({ id }) => {
                  const list = problems.filter((p) => p.chapter === id);
                  const passed = list.filter((p) => completed.has(p.id)).length;
                  const shown = open.includes(id);
                  const n = chapterNumber(id);
                  return (
                    <article key={id} className="chapter">
                      <button
                        className="chapter-title row"
                        aria-expanded={shown}
                        onClick={() =>
                          setOpen(
                            shown
                              ? open.filter((x) => x !== id)
                              : [...open, id],
                          )
                        }
                      >
                        <span className="chapter-name">
                          <strong>
                            <span>{t(`第 ${n} 章`, `Chapter ${n}`)}</span>
                            {chapter(id)}
                          </strong>
                          <small>
                            <Formula>{topic(id)}</Formula>
                          </small>
                        </span>
                        <span
                          className={
                            "mono count" +
                            (passed === list.length ? " complete" : "")
                          }
                        >
                          {passed} / {list.length}
                        </span>
                        {shown ? <ChevronDown /> : <ChevronRight />}
                      </button>
                      {shown &&
                        list.map((p) => (
                          <Fragment key={p.id}>
                            <div className="task-row row">
                              <a
                                href={detailPath("problem", p.id)}
                                className="row"
                                aria-current={
                                  p === current && !study ? "step" : undefined
                                }
                              >
                                <Status
                                  done={completed.has(p.id)}
                                  tried={attempted.has(p.id)}
                                />
                                <span className="mono serial">
                                  {numberOf(p)}
                                </span>
                                <span className="task-title">
                                  {text(p).title}
                                </span>
                                <Difficulty level={p.level} />
                              </a>
                              <Star id={p.id} />
                            </div>
                            <StudyLinks
                              exercise={p.id}
                              completed={finished}
                              current={study?.id}
                            />
                          </Fragment>
                        ))}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </section>
        <aside>
          <div className="panel progress">
            <h3>{t("学习进度", "Progress")}</h3>
            <div className="row metrics">
              <div
                className="ring"
                style={{
                  background:
                    "conic-gradient(var(--blue) " + ratio + "%,var(--track) 0)",
                }}
              >
                <strong>{ratio}%</strong>
              </div>
              <div>
                <div className="digits">
                  {done} <span>/ {problems.length}</span>
                </div>
                <span className="muted">
                  {t("已通过题目", "Problems solved")}
                </span>
              </div>
            </div>
            <a
              className="row between experiment-count"
              href={detailPath("lab", "experiments")}
            >
              <span>{t("已完成实验", "Experiments completed")}</span>
              <span className="mono">
                {finished.size} / {topics.length}
              </span>
            </a>
            {levels.map((level, i) => {
              const group = problems.filter((p) => p.level === level),
                passed = group.filter((p) => completed.has(p.id)).length;
              if (!group.length) return null;
              return (
                <div className={"row rank level" + i} key={level}>
                  <span>{t(level, ["Easy", "Medium", "Hard"][i])}</span>
                  <div className="track">
                    <div
                      style={{ width: (passed / group.length) * 100 + "%" }}
                    />
                  </div>
                  <span className="mono">
                    {passed} / {group.length}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="panel resources">
            <h3>{t("快速入口", "Quick links")}</h3>
            <a className="row" href={paths.guide}>
              <BookOpen />
              {t("QuantumCircuit 手册", "QuantumCircuit guide")}
              <ChevronRight />
            </a>
            <a className="row" href={paths.lab}>
              <FlaskConical />
              {t("量子电路实验室", "Circuit lab")}
              <ChevronRight />
            </a>
          </div>
          {attempts.length > 0 && (
            <div className="panel resources">
              <h3>{t("最近提交", "Recent submissions")}</h3>
              {attempts.slice(0, 4).map((a) => {
                const p = problemsById.get(a.problem);
                return (
                  p && (
                    <a
                      className="row"
                      key={a.id}
                      href={detailPath("submission", a.id)}
                    >
                      <Verdict status={a.status} compact />
                      {text(p).title}
                      <ChevronRight />
                    </a>
                  )
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
