import { Check, ChevronRight, Orbit } from "lucide-react";
import { useLanguage } from "../language";
import { detailPath } from "../routes";
import "./links.css";
import { pendingStudy, studiesFor, studyNumber } from "./path";
import { useStudies } from "./progress";

interface LinksProps {
  exercise: string;
  completed: ReadonlySet<string>;
  current?: string;
}

export function StudyLinks({ exercise, completed, current }: LinksProps) {
  const { t } = useLanguage();
  const group = studiesFor(exercise);
  if (!group.length) return null;
  return (
    <div className="study-links">
      {group.map((item) => (
        <a
          key={item.id}
          href={detailPath("learn", item.id)}
          aria-current={current === item.id ? "step" : undefined}
        >
          {completed.has(item.id) ? (
            <Check className="finished" aria-label={t("已完成", "Complete")} />
          ) : (
            <Orbit />
          )}
          <span>
            {t("实验", "Lab")} {studyNumber(item)}
          </span>
          {t(item.title[0], item.title[1])}
          <ChevronRight />
        </a>
      ))}
    </div>
  );
}

export function TaskStudies({ exercise }: { exercise: string }) {
  const { completed } = useStudies();
  return <StudyLinks exercise={exercise} completed={completed} />;
}

export function StudySuggestion({ exercise }: { exercise: string }) {
  const { t } = useLanguage();
  const { completed } = useStudies();
  const activity = pendingStudy(exercise, completed);
  if (!activity) return null;
  return (
    <a
      className="study-suggestion link"
      href={detailPath("learn", activity.id)}
    >
      <Orbit />
      {t("下一步实验", "Next experiment")} ·{" "}
      {t(activity.title[0], activity.title[1])}
      <ChevronRight />
    </a>
  );
}
