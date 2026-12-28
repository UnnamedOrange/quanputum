import { Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../language";
import type { Prediction as Checkpoint } from "./principle";

export function Prediction({ check }: { check: Checkpoint }) {
  const { t } = useLanguage();
  const [choice, select] = useState<number>();
  const correct = choice === check.answer;
  return (
    <section className="prediction panel">
      <h2>{t(...check.question)}</h2>
      {check.given && <p>{t(...check.given)}</p>}
      <div
        className="prediction-choices"
        role="group"
        aria-label={t(...check.question)}
      >
        {check.options.map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={choice === i}
            onClick={() => select(i)}
          >
            {t(...label)}
          </button>
        ))}
      </div>
      <div role="status">
        {choice !== undefined && (
          <p>
            {correct ? <Check /> : <RotateCcw />}
            <strong>
              {correct
                ? t("判断正确。", "Correct. ")
                : t("再试一次。", "Try again. ")}
            </strong>
            {t(...check.explanation)}
          </p>
        )}
      </div>
    </section>
  );
}
