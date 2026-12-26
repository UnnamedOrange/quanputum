import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Diagnostic } from "../execution";
import type { Text } from "../language";
import { useLanguage } from "../language";
import type { Violation } from "../problems/judge";
import { detailPath } from "../routes";
import { cancel, useJournal } from "../submissions/journal";
import { active, failed, passed, type Submission } from "../submissions/queue";
import { verdict } from "../submissions/verdict";
import "./console.css";
import { Trace } from "./Trace";
import { Verdict } from "./Verdict";

function explain(issue: Violation, t: Text) {
  switch (issue.kind) {
    case "required":
      return t(
        `请使用一次 ${issue.name.toUpperCase()} 门。`,
        `Apply the ${issue.name.toUpperCase()} gate once.`,
      );
    case "gate":
      return t(
        `本题禁用 ${issue.name} 门。`,
        `Gate ${issue.name} is not allowed.`,
      );
    case "connection": {
      const [gate, ...args] = issue.op;
      const call = gate + "(" + args.join(", ") + ")";
      return t(
        `本题不允许连接 ${call}。`,
        `Connection ${call} is not allowed.`,
      );
    }
    case "budget":
      return t(
        `用了 ${issue.count} 个门，超过上限 ${issue.limit}。`,
        `Used ${issue.count} gates. The limit is ${issue.limit}.`,
      );
    case "state":
      return t(
        "输出态与目标态不符。",
        "The output differs from the target state.",
      );
  }
}

export type GoToLine = (line: number) => void;

export function ErrorDetails({
  error,
  line,
  goToLine,
}: {
  error: Diagnostic;
  line?: number;
  goToLine?: GoToLine;
}) {
  const { t, lang } = useLanguage();
  const location = line && "solution.py:" + line;
  return (
    <pre className="danger">
      {line && goToLine ? (
        <button
          className="link"
          onClick={() => goToLine(line)}
          title={t("跳转到错误行", "Go to error line")}
        >
          {location}
        </button>
      ) : location ? (
        location + "\n"
      ) : null}
      {typeof error === "string" ? error : error[lang]}
    </pre>
  );
}
export function Runtime({ ms }: { ms?: number }) {
  return ms === undefined ? null : (
    <span className="muted mono">Python {ms} ms</span>
  );
}

export function CaseResults({
  entry,
  children,
  stale = false,
  showLink = false,
  goToLine,
}: {
  entry: Submission;
  children?: ReactNode;
  stale?: boolean;
  showLink?: boolean;
  goToLine?: GoToLine;
}) {
  const { t } = useLanguage();
  const [chosen, choose] = useState<number>();
  const { attempts } = useJournal();
  const { cases, status } = entry;
  const firstFailure = cases.findIndex((c) => failed(c.status));
  const runningIndex = cases.findIndex((c) => c.status === "running");
  const finished = cases.filter((c) => !active(c.status)).length;
  const index =
    chosen ?? (firstFailure >= 0 ? firstFailure : Math.max(0, runningIndex));
  const ahead =
    status === "queued"
      ? attempts
          .slice(attempts.findIndex((a) => a.id === entry.id) + 1)
          .filter((a) => active(a.status)).length
      : 0;
  const following = cases.findIndex((c, i) => i > index && failed(c.status));
  const nextFailure = following >= 0 ? following : firstFailure;
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = list.current;
    const button = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!box || !button) return;
    const top = button.offsetTop;
    const bottom = top + button.offsetHeight;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (bottom > box.scrollTop + box.clientHeight)
      box.scrollTop = bottom - box.clientHeight;
  }, [index]);
  const { example, outcome, error, line, status: phase } = cases[index];
  return (
    <section className="panel console">
      <div
        className="row console-title submission-title"
        aria-live="polite"
        aria-atomic="true"
      >
        <Verdict status={status} />
        {ahead > 0 ? (
          <span className="case-total">
            {t(`前方 ${ahead} 次提交`, `${ahead} ahead`)}
          </span>
        ) : (
          <span className="case-total">
            {active(status) ? t("已评测", "Judged") : t("已通过", "Passed")}{" "}
            <b>
              {active(status) ? finished : passed(entry)} / {cases.length}
            </b>
          </span>
        )}
        {stale && <small>{t("代码已更改", "Code changed")}</small>}
        <div className="row result-links">
          {!active(status) &&
            nextFailure >= 0 &&
            nextFailure !== index &&
            cases.length > 5 && (
              <button className="link" onClick={() => choose(nextFailure)}>
                {t("查看错误", "Failure")} #{nextFailure + 1}
              </button>
            )}
          {active(status) && (
            <button className="link" onClick={() => cancel(entry.id)}>
              {t("取消评测", "Cancel")}
            </button>
          )}
          {showLink && (
            <a className="link" href={detailPath("submission", entry.id)}>
              {t("提交详情", "Details")}
              <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
      {children}
      {active(status) && (
        <progress
          className="judge-progress"
          max={cases.length}
          value={finished}
          aria-label={t("评测进度", "Judging progress")}
        />
      )}
      <div
        className="case-list"
        ref={list}
        role="group"
        aria-label={t("测试用例", "Test cases")}
      >
        {cases.map((c, i) => {
          const { code, label, tone } = verdict(c.status, t);
          const title = `#${i + 1} · n=${c.example.width} · ${c.example.name} · ${code} ${label}`;
          return (
            <button
              key={i}
              className={"verdict " + tone}
              data-verdict={code}
              title={title}
              aria-label={title}
              aria-pressed={i === index}
              onClick={() => choose(i)}
            >
              <span>#{i + 1}</span>
              <b>{code}</b>
            </button>
          );
        })}
      </div>
      <div className="case-info">
        <div className="row between">
          <code>
            #{index + 1} · n = {example.width} · {example.name}
          </code>
          <Verdict status={phase} />
          <Runtime ms={cases[index].pythonMs} />
          {outcome && (
            <span>
              {t("保真度", "Fidelity")}{" "}
              <b>{Number(outcome.score.toFixed(10))}</b>
            </span>
          )}
        </div>
        {outcome?.reason && (
          <p className="danger">{explain(outcome.reason, t)}</p>
        )}
        {error && (
          <ErrorDetails
            error={error}
            line={line}
            goToLine={stale ? undefined : goToLine}
          />
        )}
      </div>
      {entry.output && (
        <details className="case-output">
          <summary>{t("程序输出", "Program output")}</summary>
          <pre>{entry.output}</pre>
        </details>
      )}
      {outcome && (
        <Trace
          key={index}
          circuit={outcome.circuit}
          basis={example.basis}
          prepare={example.prepare}
          expected={outcome.expected}
          finalState={outcome.actual}
        />
      )}
    </section>
  );
}
