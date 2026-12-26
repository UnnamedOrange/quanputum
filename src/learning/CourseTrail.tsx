import { ArrowRight, ChevronRight } from "lucide-react";
import { useLanguage } from "../language";
import { numberOf, problems, problemsById } from "../problems";
import { chapterNumber } from "../problems/course";
import { detailPath, paths, type Route } from "../routes";
import { useJournal } from "../submissions/journal";
import "./course-trail.css";
import { studyNumber } from "./path";
import { useLearningPlace } from "./progress";
import { topics } from "./topics";

export function CourseTrail({ route }: { route: Route }) {
  const { chapter, t, text } = useLanguage();
  const lab = route.section === paths.lab ? route.id : undefined;
  const guided = topics.find((item) => item.id === lab);
  const copy = topics.find((item) => "edit-" + item.id === lab);
  const { last, study } = useLearningPlace();
  const { solved, loaded } = useJournal();
  const experiment = guided ?? copy ?? study;
  const current = problemsById.get(experiment?.exercise ?? last);
  const label = t("学习位置", "Course position");
  if (!current)
    return (
      <nav className="course-trail wrap" aria-label={label}>
        <a className="link" href={paths.home}>
          {t("查看学习路径", "Explore the learning path")}
          <ArrowRight />
        </a>
        {loaded && (
          <span>
            {t("已通过", "Solved")} {solved.length} / {problems.length}
          </span>
        )}
      </nav>
    );
  const unit = chapterNumber(current.chapter);
  const practice = detailPath("problem", current.id);
  const resume = !guided && experiment;
  return (
    <nav className="course-trail wrap" aria-label={label}>
      <div className="row course-location">
        <a href={paths.home}>{t("学习路径", "Learning path")}</a>
        <ChevronRight />
        <span className="course-chapter">
          {t(`第 ${unit} 章`, `Chapter ${unit}`)} · {chapter(current.chapter)}
        </span>
        <ChevronRight className="course-chapter" />
        <a className="course-exercise" href={practice}>
          <span className="mono">{numberOf(current)}</span>{" "}
          {text(current).title}
        </a>
      </div>
      <a
        className="course-return link"
        href={resume ? detailPath("learn", resume.id) : practice}
      >
        {resume ? (
          <>
            {t("返回实验", "Back to lab")} {studyNumber(resume)}
            <span> · {t(resume.title[0], resume.title[1])}</span>
          </>
        ) : guided ? (
          t("进入练习", "Open exercise")
        ) : (
          t("返回练习", "Back to exercise")
        )}
        <ArrowRight />
      </a>
    </nav>
  );
}
