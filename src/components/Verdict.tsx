import { useLanguage } from "../language";
import type { Phase } from "../submissions/queue";
import { verdict } from "../submissions/verdict";
import "./verdict.css";

export function Verdict({
  status,
  compact = false,
}: {
  status: Phase;
  compact?: boolean;
}) {
  const { t } = useLanguage();
  const { code, label, tone } = verdict(status, t);
  return (
    <strong
      className={"verdict " + tone}
      data-verdict={code}
      title={code + " · " + label}
    >
      <span className="verdict-code">{code}</span>
      <span className={compact ? "sr-only" : "verdict-label"}>{label}</span>
    </strong>
  );
}
