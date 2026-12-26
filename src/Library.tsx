import { Bookmark, Search, X } from "lucide-react";
import { useState } from "react";
import { Difficulty, Star, Status } from "./components/Common";
import { useLanguage } from "./language";
import "./library.css";
import { numberOf, problems } from "./problems";
import { chapterNumber, stages } from "./problems/course";
import { levels } from "./problems/model";
import { gates } from "./quantum/gates";
import { detailPath } from "./routes";
import { useStars } from "./storage";
import { useJournal } from "./submissions/journal";

export function Library() {
  const { t, text, chapter } = useLanguage();
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState("");
  const [level, setLevel] = useState(0);
  const [status, setStatus] = useState(0);
  const [onlyStars, toggle] = useState(false);
  const [stars] = useStars();
  const { solved, attempts } = useJournal();
  const tried = new Set(attempts.map((a) => a.problem));
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = problems.filter((p) => {
    const progress = solved.includes(p.id) ? 1 : tried.has(p.id) ? 2 : 3;
    const terms = [
      numberOf(p),
      p.title,
      p.en.title,
      ...p.tags,
      ...p.en.tags,
      ...p.allowed,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!unit || p.chapter === unit || (unit === "gates" && !!p.introduces)) &&
      (!level || p.level === levels[level - 1]) &&
      (!status || progress === status) &&
      (!onlyStars || stars.includes(p.id)) &&
      words.every((word) =>
        Object.hasOwn(gates, word)
          ? p.allowed.some((name) => name === word)
          : terms.includes(word),
      )
    );
  });
  const reset = () => {
    setQuery("");
    setUnit("");
    setStatus(0);
    setLevel(0);
    toggle(false);
  };
  const search = t(
    "搜索题号、题名、标签或量子门",
    "Search by number, title, tag or gate",
  );
  const saved = t("收藏", "Bookmarks");
  return (
    <main className="wrap list-page">
      <div className="row page-heading">
        <h1>{t("题库", "Problems")}</h1>
        <span className="muted">
          {matches.length} / {problems.length}
        </span>
      </div>
      <div className="filters row">
        <label className="search row">
          <Search />
          <input
            aria-label={search}
            type="search"
            placeholder={search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label={t("章节", "Chapter")}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="">{t("全部章节", "All chapters")}</option>
          <option value="gates">{t("单门练习", "Gate lessons")}</option>
          {stages.map((stage) => (
            <optgroup key={stage.en} label={t(stage.title, stage.en)}>
              {stage.chapters.map(({ id }) => (
                <option key={id} value={id}>
                  {chapterNumber(id)} · {chapter(id)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <select
          aria-label={t("难度", "Difficulty")}
          value={level}
          onChange={(e) => setLevel(+e.target.value)}
        >
          <option value={0}>{t("全部难度", "All levels")}</option>
          {levels.map((name, i) => (
            <option key={name} value={i + 1}>
              {t(name, ["Easy", "Medium", "Hard"][i])}
            </option>
          ))}
        </select>
        <select
          aria-label={t("状态", "Status")}
          value={status}
          onChange={(e) => setStatus(+e.target.value)}
        >
          {[
            t("全部状态", "All statuses"),
            t("已通过", "Solved"),
            t("尝试中", "Attempted"),
            t("未开始", "Not started"),
          ].map((s, i) => (
            <option key={i} value={i}>
              {s}
            </option>
          ))}
        </select>
        <button
          className="secondary"
          aria-pressed={onlyStars}
          onClick={() => toggle(!onlyStars)}
        >
          <Bookmark />
          {saved}
        </button>
      </div>
      <div className="panel listing">
        <table>
          <thead>
            <tr>
              <th className="status-column" aria-label={t("状态", "Status")} />
              <th className="number-column">#</th>
              <th>{t("题目", "Problem")}</th>
              <th className="wide chapter-column">{t("章节", "Chapter")}</th>
              <th className="wide tags-column">{t("标签", "Tags")}</th>
              <th className="difficulty-column">{t("难度", "Difficulty")}</th>
              <th className="bookmark-column" aria-label={saved} />
            </tr>
          </thead>
          <tbody>
            {matches.map((p) => (
              <tr key={p.id}>
                <td>
                  <Status
                    done={solved.includes(p.id)}
                    tried={tried.has(p.id)}
                  />
                </td>
                <td className="mono muted">{numberOf(p)}</td>
                <td>
                  <a href={detailPath("problem", p.id)}>{text(p).title}</a>
                </td>
                <td className="wide muted">{chapter(p.chapter)}</td>
                <td className="wide">
                  {text(p).tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </td>
                <td>
                  <Difficulty level={p.level} />
                </td>
                <td>
                  <Star id={p.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!matches.length && (
          <div className="empty">
            <p>{t("没有符合条件的题目", "No matching problems")}</p>
            <button className="link" onClick={reset}>
              <X />
              {t("清除筛选", "Clear filters")}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
