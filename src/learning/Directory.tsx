import { ArrowRight, ChevronRight, ListTree, Orbit, Route } from "lucide-react";
import { useLanguage } from "../language";
import { numberOf, problemsById } from "../problems";
import { chapterNumber, stages } from "../problems/course";
import { detailPath, paths } from "../routes";
import "./directory.css";
import { useLearningPlace, useStudies } from "./progress";
import { StudyLinks } from "./StudyLinks";
import { topics } from "./topics";

export function Directory() {
  const { t, chapter, text } = useLanguage();
  const { completed } = useStudies();
  const { study } = useLearningPlace();
  const first = topics.find((item) => !completed.has(item.id));
  const groups = stages
    .map((stage) => ({
      stage,
      units: stage.chapters
        .map(({ id }) => ({
          id,
          topics: topics.filter(
            (topic) => problemsById.get(topic.exercise)?.chapter === id,
          ),
        }))
        .filter((unit) => unit.topics.length),
    }))
    .filter((group) => group.units.length);
  return (
    <div className="lab-grid lab-directory">
      <aside className="lab-rail">
        <nav
          aria-label={t("实验阶段", "Experiment stages")}
          className="directory-nav panel"
        >
          <h2 className="lab-bar">
            <ListTree />
            {t("实验目录", "Experiments")}
          </h2>
          <div className="lab-list">
            {groups.map(({ stage, units }, i) => (
              <button
                key={stage.en}
                onClick={() => document.getElementById("stage-" + i)?.focus()}
              >
                <span className="mono">{i + 1}</span>
                {t(stage.title, stage.en)}
                <small>{units.reduce((n, u) => n + u.topics.length, 0)}</small>
              </button>
            ))}
            <a className="lab-return" href={paths.home}>
              <Route />
              {t("学习路径", "Learning path")}
              <ChevronRight />
            </a>
          </div>
        </nav>
      </aside>
      <section>
        <div className="directory-resume panel row between">
          <span className="row">
            <Orbit />
            {t("已完成实验", "Experiments completed")}　{completed.size} /{" "}
            {topics.length}
          </span>
          <a
            className="primary"
            href={first ? detailPath("learn", first.id) : paths.home}
          >
            {first
              ? t("前往首个未完成的实验", "Open first unfinished lab")
              : t("学习路径", "Learning path")}
            <ArrowRight />
          </a>
        </div>
        {groups.map(({ stage, units }, i) => (
          <section className="experiment-stage" key={stage.en}>
            <h2 id={"stage-" + i} tabIndex={-1}>
              <span>{t("阶段 " + (i + 1), "Stage " + (i + 1))}</span>
              {t(stage.title, stage.en)}
            </h2>
            <div className="panel">
              {units.map(({ id, topics: items }) => (
                <section key={id}>
                  <h3>
                    <span>
                      {t(
                        "第 " + chapterNumber(id) + " 章",
                        "Chapter " + chapterNumber(id),
                      )}
                    </span>
                    {chapter(id)}
                  </h3>
                  {Array.from(
                    new Set(items.map((item) => item.exercise)),
                    (id) => {
                      const exercise = problemsById.get(id)!;
                      return (
                        <div key={id} className="directory-entry">
                          <a
                            className="row directory-exercise"
                            href={detailPath("problem", id)}
                          >
                            <span className="mono">{numberOf(exercise)}</span>
                            {text(exercise).title}
                            <ChevronRight />
                          </a>
                          <StudyLinks
                            exercise={id}
                            completed={completed}
                            current={study?.id}
                          />
                        </div>
                      );
                    },
                  )}
                </section>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
