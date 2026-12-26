import { SquareTerminal } from "lucide-react";
import {
  CaseResults,
  ErrorDetails,
  Runtime,
  type GoToLine,
} from "../components/Console";
import { Trace } from "../components/Trace";
import { Verdict } from "../components/Verdict";
import { useLanguage } from "../language";
import type { Example, Problem } from "../problems/model";
import type { Submission } from "../submissions/queue";
import { Feedback } from "./Lesson";
import type { Report } from "./useRunner";

export function Result({
  report,
  problem,
  example,
  stale,
  submission,
  goToLine,
}: {
  goToLine: GoToLine;
  problem?: Problem;
  report?: Report;
  example?: Example;
  stale: boolean;
  submission?: Submission;
}) {
  const { t } = useLanguage();
  if (submission)
    return (
      <CaseResults
        key={submission.id}
        entry={submission}
        stale={stale}
        showLink
        goToLine={goToLine}
      >
        {!stale && problem && <Feedback problem={problem} entry={submission} />}
      </CaseResults>
    );
  const title = report ? t("运行结果", "Result") : t("控制台", "Console");
  return (
    <section className="panel console" aria-live="polite">
      <div className="row console-title">
        <SquareTerminal />
        {report?.status ? (
          <Verdict status={report.status} />
        ) : (
          <strong>{title}</strong>
        )}
        <Runtime ms={report?.pythonMs} />
        {stale && <small>{t("代码已更改", "Code changed")}</small>}
      </div>
      {!report && (
        <div className="empty-result">
          {t("运行查看量子态", "Run to inspect the state")}{" "}
          <kbd>Ctrl / ⌘ + Enter</kbd>
        </div>
      )}
      {report?.output && <pre>{report.output}</pre>}
      {report?.error && (
        <ErrorDetails
          error={report.error}
          line={report.line}
          goToLine={stale ? undefined : goToLine}
        />
      )}
      {report?.circuit && (
        <Trace
          circuit={report.circuit}
          basis={example?.basis}
          prepare={example?.prepare}
          finalState={report.state}
        />
      )}
    </section>
  );
}
