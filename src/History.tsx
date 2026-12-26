import { ArrowLeft, ChevronRight, History as Clock } from "lucide-react";
import { useState } from "react";
import { Dialog } from "./components/Common";
import { CaseResults } from "./components/Console";
import { Verdict } from "./components/Verdict";
import "./history.css";
import { dates, useLanguage } from "./language";
import "./library.css";
import { problems } from "./problems";
import { detailPath, paths } from "./routes";
import { draftKey, save } from "./storage";
import { useJournal } from "./submissions/journal";
import { passed, type Submission } from "./submissions/queue";
import { phases, verdict } from "./submissions/verdict";

function Snapshot({ item }: { item: Submission }) {
  const { lang, t, text } = useLanguage();
  const p = problems.find((p) => p.id === item.problem);
  const [confirm, ask] = useState(false);
  return (
    <main className="wrap">
      <a className="link" href={paths.history}>
        <ArrowLeft />
        {t("提交记录", "Submissions")}
      </a>
      <section className="panel snapshot">
        <h2>{p ? text(p).title : item.problem}</h2>
        <div className="row snapshot-meta">
          <span>Python · {item.device}</span>
          <span className="muted">
            {new Date(item.time).toLocaleString(dates(lang))}
          </span>
        </div>
        <CaseResults key={item.id} entry={item} />
        <pre>{item.source}</pre>
        {p && (
          <div className="row">
            <button className="primary" onClick={() => ask(true)}>
              {t("恢复此版本", "Restore version")}
            </button>
            <a className="secondary" href={detailPath("problem", p.id)}>
              {t("打开题目", "Open problem")}
            </a>
          </div>
        )}
        {confirm && p && (
          <Dialog
            title={t("覆盖本题的当前草稿？", "Overwrite the current draft?")}
            close={() => ask(false)}
          >
            <div className="row confirmation-actions">
              <button className="secondary" onClick={() => ask(false)}>
                {t("取消", "Cancel")}
              </button>
              <button
                className="primary"
                onClick={() => {
                  save(draftKey(p.id), item.source);
                  location.hash = detailPath("problem", p.id);
                }}
              >
                {t("恢复", "Restore")}
              </button>
            </div>
          </Dialog>
        )}
      </section>
    </main>
  );
}

export function History({ id }: { id?: string }) {
  const { lang, t, text } = useLanguage();
  const { attempts, loaded } = useJournal();
  const [filter, setFilter] = useState("");
  const [phase, setPhase] = useState("");
  const snapshot = attempts.find((a) => a.id === id);
  if (snapshot) return <Snapshot item={snapshot} />;
  if (!loaded) return <main className="wrap" aria-busy="true" />;
  const date = new Intl.DateTimeFormat(dates(lang), { dateStyle: "short" });
  const time = new Intl.DateTimeFormat(dates(lang), { timeStyle: "short" });
  const list = attempts.filter(
    (a) => (!filter || a.problem === filter) && (!phase || a.status === phase),
  );
  return (
    <main className="wrap list-page">
      <div className="row between page-heading">
        <h1>{t("提交记录", "Submissions")}</h1>
        {attempts.length > 0 && (
          <div className="history-filters">
            <select
              value={phase}
              onChange={(e) => setPhase(e.target.value)}
              aria-label={t("按结果筛选", "Filter by verdict")}
            >
              <option value="">{t("全部结果", "All verdicts")}</option>
              {phases
                .filter(
                  (status) =>
                    attempts.some((a) => a.status === status) ||
                    phase === status,
                )
                .map((status) => {
                  const { code, label } = verdict(status, t);
                  return (
                    <option key={status} value={status}>
                      {code} · {label}
                    </option>
                  );
                })}
            </select>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("按题目筛选", "Filter by problem")}
            >
              <option value="">{t("全部题目", "All problems")}</option>
              {problems
                .filter((p) => attempts.some((a) => a.problem === p.id))
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {text(p).title}
                  </option>
                ))}
            </select>
          </div>
        )}
      </div>
      {id && <p>{t("找不到该记录。", "Submission unavailable.")}</p>}
      {attempts.length === 0 ? (
        <div className="panel empty">
          <Clock />
          <h3>{t("暂无提交", "No submissions yet")}</h3>
          <a className="primary" href={paths.problems}>
            {t("浏览题库", "Browse problems")}
            <ChevronRight />
          </a>
        </div>
      ) : (
        <section className="panel listing history">
          <table>
            <thead>
              <tr>
                <th>{t("题目", "Problem")}</th>
                <th className="verdict-column">{t("结果", "Verdict")}</th>
                <th className="tests-column">{t("用例", "Tests")}</th>
                <th className="wide device-column">{t("设备", "Device")}</th>
                <th className="time-column">{t("时间", "Submitted")}</th>
                <th className="wide detail-column" />
              </tr>
            </thead>
            <tbody>
              {list.map((item) => {
                const p = problems.find((p) => p.id === item.problem);
                return (
                  <tr key={item.id}>
                    <td>
                      <a href={detailPath("submission", item.id)}>
                        {p ? text(p).title : item.problem}
                      </a>
                    </td>
                    <td>
                      <Verdict status={item.status} />
                    </td>
                    <td className="test-count">
                      {passed(item)}/{item.cases.length}
                    </td>
                    <td className="wide">{item.device}</td>
                    <td className="muted">
                      <time dateTime={new Date(item.time).toISOString()}>
                        {date.format(item.time)} {time.format(item.time)}
                      </time>
                    </td>
                    <td className="wide">
                      <ChevronRight />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!list.length && (
            <div className="empty">
              <p role="status">
                {t("没有符合条件的记录。", "No matching submissions.")}
              </p>
              <button
                className="link"
                onClick={() => {
                  setFilter("");
                  setPhase("");
                }}
              >
                {t("清除筛选", "Clear filters")}
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
