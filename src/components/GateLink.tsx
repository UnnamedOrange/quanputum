import type { ReactNode } from "react";
import { useLanguage } from "../language";
import { lessonsByGate, numberOf } from "../problems";
import type { Gate } from "../quantum/gates";
import { detailPath } from "../routes";

export function GateLink({
  gate,
  children,
}: {
  gate: Gate;
  children?: ReactNode;
}) {
  const { t, text } = useLanguage();
  const lesson = lessonsByGate.get(gate);
  if (!lesson) return children ?? null;
  const title = text(lesson).title;
  return (
    <a
      className="gate-lesson"
      href={detailPath("problem", lesson.id)}
      title={title}
      aria-label={t(
        `练习 ${numberOf(lesson)}，${title}`,
        `Practice ${numberOf(lesson)}, ${title}`,
      )}
    >
      {children ?? (
        <>
          {t("练习", "Practice")} {numberOf(lesson)}
        </>
      )}
    </a>
  );
}
