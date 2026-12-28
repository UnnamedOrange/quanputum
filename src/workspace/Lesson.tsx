import { ArrowRight } from "lucide-react";
import { Formula } from "../components/Formula";
import { useLanguage } from "../language";
import { StudySuggestion } from "../learning/StudyLinks";
import { numberOf, problems, problemsById } from "../problems";
import { nextLesson, type Problem } from "../problems/model";
import { detailPath, paths } from "../routes";
import { useJournal } from "../submissions/journal";
import type { Submission } from "../submissions/queue";
import "./lesson.css";

export function LessonText({ children }: { children: string }) {
  return children
    .split("`")
    .map((s, i) =>
      i % 2 ? <code key={i}>{s}</code> : <Formula key={i}>{s}</Formula>,
    );
}

export function Review({ problem }: { problem: Problem }) {
  const { t, text } = useLanguage();
  const earlier = problem.review && problemsById.get(problem.review);
  return earlier ? (
    <a className="link review" href={detailPath("problem", earlier.id)}>
      {t("回顾", "Review")} {numberOf(earlier)} · {text(earlier).title}
      <ArrowRight />
    </a>
  ) : null;
}

export function Feedback({
  entry,
  problem,
}: {
  entry: Submission;
  problem: Problem;
}) {
  const { solved } = useJournal();
  const { t, text } = useLanguage();
  if (entry.status === "wrong") {
    return (
      <details className="feedback">
        <summary>{t("解题提示", "Get a hint")}</summary>
        <p>
          <LessonText>{text(problem).hints[0]}</LessonText>
        </p>
        <Review problem={problem} />
      </details>
    );
  }
  if (entry.status !== "accepted") return null;
  const next = nextLesson(problems, solved, problem.id);
  return next ? (
    <>
      <StudySuggestion exercise={next.id} />
      <a className="feedback row between" href={detailPath("problem", next.id)}>
        <div>
          <strong>
            {t("下一题", "Next")} {numberOf(next)} · {text(next).title}
          </strong>
          <small>
            <Formula>{text(next).goal}</Formula>
          </small>
        </div>
        <ArrowRight />
      </a>
    </>
  ) : (
    <a className="feedback row between" href={paths.home}>
      {t("全部通过，查看学习路径", "All solved. View learning path")}
      <ArrowRight />
    </a>
  );
}
