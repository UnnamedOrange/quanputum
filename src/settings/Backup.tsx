import { Check, Download, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { copyId, seedKey, snapshot, widthKey } from "../lab/drafts";
import { dates, useLanguage } from "../language";
import { studyKey, useStudies } from "../learning/progress";
import { topics } from "../learning/topics";
import { problems } from "../problems";
import { limits } from "../quantum/gates";
import {
  draftKey,
  saveAll,
  storedDrafts,
  useStars,
  useStored,
} from "../storage";
import { mergeJournal, useJournal } from "../submissions/journal";
import {
  exportArchive,
  mergeDrafts,
  parseArchive,
  type Archive,
} from "./archive";
import { useEditorPreferences, useTheme } from "./preferences";

type Notice =
  | "invalid"
  | "too-large"
  | "unavailable"
  | "imported"
  | "temporary"
  | "capacity";

function drafts() {
  return storedDrafts().map((draft) => ({ ...draft, lab: snapshot(draft.id) }));
}

function download(data: Archive) {
  const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download =
    "quanputum-" +
    new Date(data.createdAt).toISOString().slice(0, 10) +
    ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const sections = [
  "preferences",
  "progress",
  "experiments",
  "drafts",
  "submissions",
] as const;
type Section = (typeof sections)[number];

function ImportPreview({
  backup,
  close,
  done,
}: {
  backup: Archive;
  close: () => void;
  done: (notice: Notice) => void;
}) {
  const { lang, t, text } = useLanguage();
  const [stars] = useStars();
  const { completed } = useStudies();
  const previewRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    previewRef.current?.scrollIntoView({ block: "nearest" });
  }, []);
  const [overwrite, setOverwrite] = useState(false);
  const [selected, setSelected] = useState<Section[]>([...sections]);
  const [busy, setBusy] = useState(false);
  const { conflicts, changes } = mergeDrafts(
    drafts(),
    backup.drafts,
    overwrite,
  );
  const labels = {
    preferences: t("设置", "Preferences"),
    progress: t("通过与收藏", "Solved and bookmarked"),
    experiments: t("已完成实验", "Completed experiments"),
    drafts: t("代码草稿", "Drafts"),
    submissions: t("提交记录", "Submissions"),
  };
  const values = {
    preferences: backup.preferences.language === "zh" ? "简体中文" : "English",
    progress: backup.solved.length + " + " + backup.stars.length,
    experiments: backup.studies?.length ?? 0,
    drafts: backup.drafts.length,
    submissions: backup.submissions.length,
  };
  async function apply() {
    setBusy(true);
    try {
      const entries: [string, unknown][] = [];
      if (selected.includes("preferences")) {
        const { language, theme, fontSize, wrap, labWidth } =
          backup.preferences;
        entries.push(
          ["language", language],
          ["theme", theme],
          ["font-size", fontSize],
          ["wrap", wrap],
          ["lab-width", labWidth],
        );
      }
      if (selected.includes("progress")) {
        entries.push(["stars", [...new Set([...stars, ...backup.stars])]]);
        if (backup.last) entries.push(["last", backup.last]);
      }
      if (selected.includes("experiments") && backup.studies?.length)
        entries.push([
          studyKey,
          [...new Set([...completed, ...backup.studies])],
        ]);
      if (selected.includes("drafts"))
        for (const draft of changes) {
          entries.push([draftKey(draft.id), draft.source]);
          if (draft.lab)
            entries.push(
              [widthKey(draft.id), draft.lab.width],
              [seedKey(draft.id), draft.lab.initial],
            );
        }
      await mergeJournal(
        selected.includes("submissions") ? backup.submissions : [],
        selected.includes("progress") ? backup.solved : [],
      );
      const saved = saveAll(entries);
      done(saved ? "imported" : "temporary");
    } catch (e) {
      done(
        e instanceof Error && e.message === "History capacity exceeded"
          ? "capacity"
          : "unavailable",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div ref={previewRef} className="preview">
      <div className="row between">
        <strong>{t("导入预览", "Import preview")}</strong>
        <small>{new Date(backup.createdAt).toLocaleString(dates(lang))}</small>
      </div>
      {sections.map((key) => (
        <label className="row" key={key}>
          <input
            type="checkbox"
            disabled={busy}
            checked={selected.includes(key)}
            onChange={(e) =>
              setSelected(
                e.target.checked
                  ? [...selected, key]
                  : selected.filter((s) => s !== key),
              )
            }
          />
          {labels[key]}
          <b>{values[key]}</b>
        </label>
      ))}
      {selected.includes("drafts") && conflicts.length > 0 && (
        <div className="conflicts">
          <strong>
            {t(
              `${conflicts.length} 份草稿有冲突`,
              `${conflicts.length} conflicting draft${conflicts.length === 1 ? "" : "s"}`,
            )}
          </strong>
          <small>
            {conflicts
              .map(({ id }) => {
                const p = problems.find((p) => p.id === id);
                const lab = topics.find((item) => copyId(item.id) === id);
                if (lab) return t(lab.title[0], lab.title[1]);
                return p
                  ? text(p).title
                  : id === "lab"
                    ? t("实验室", "Lab")
                    : id;
              })
              .join(" · ")}
          </small>
          <select
            aria-label={t("处理冲突", "Draft conflicts")}
            disabled={busy}
            value={overwrite ? "incoming" : "local"}
            onChange={(e) => setOverwrite(e.target.value === "incoming")}
          >
            <option value="local">
              {t("保留当前草稿", "Keep current drafts")}
            </option>
            <option value="incoming">
              {t("用备份覆盖", "Replace with backup")}
            </option>
          </select>
        </div>
      )}
      <div className="row preview-actions">
        <button className="secondary" disabled={busy} onClick={close}>
          {t("取消", "Cancel")}
        </button>
        <button
          className="primary"
          disabled={busy || !selected.length}
          onClick={apply}
        >
          {t("确认导入", "Import selected")}
        </button>
      </div>
    </div>
  );
}

export function Backup() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const { fontSize, wrap } = useEditorPreferences();
  const [stars] = useStars();
  const { completed } = useStudies();
  const [last] = useStored("last", "");
  const [width] = useStored("lab-width", 2);
  const { solved, attempts, loaded } = useJournal();
  const file = useRef<HTMLInputElement>(null);
  const [backup, preview] = useState<Archive>();
  const [notice, notify] = useState<Notice>();
  const [reading, setReading] = useState(false);
  const messages = {
    invalid: t(
      "文件无效或版本不兼容。",
      "Invalid file or incompatible version.",
    ),
    "too-large": t("备份文件过大。", "Backup file is too large."),
    unavailable: t(
      "写入失败，请检查可用空间。",
      "Could not save. Check available storage.",
    ),
    imported: t("已导入", "Imported"),
    temporary: t("部分更改未能保存。", "Some changes could not be saved."),
    capacity: t(
      "记录空间不足，取消勾选提交记录后重试。",
      "Insufficient history capacity. Deselect submissions and retry.",
    ),
  };
  async function open(input: HTMLInputElement) {
    const selected = input.files?.[0];
    input.value = "";
    if (!selected) return;
    notify(undefined);
    if (selected.size > 128 * 1024 * 1024) {
      notify("too-large");
      return;
    }
    setReading(true);
    try {
      preview(parseArchive(await selected.text()));
    } catch {
      notify("invalid");
    } finally {
      setReading(false);
    }
  }
  function save() {
    const labWidth =
      Number.isInteger(width) && width >= 1 && width <= limits.qubits
        ? width
        : 2;
    download(
      exportArchive({
        preferences: { language: lang, theme, fontSize, wrap, labWidth },
        last,
        stars,
        solved,
        studies: [...completed],
        drafts: drafts(),
        submissions: attempts,
      }),
    );
  }
  return (
    <section className="backup">
      <h3>{t("学习数据", "Learning data")}</h3>
      {backup ? (
        <ImportPreview
          backup={backup}
          close={() => {
            preview(undefined);
            notify(undefined);
          }}
          done={(status) => {
            notify(status);
            if (status === "imported" || status === "temporary")
              preview(undefined);
          }}
        />
      ) : (
        <div className="row backup-actions">
          <input
            hidden
            ref={file}
            type="file"
            aria-label={t("选择备份", "Choose backup")}
            accept=".json,application/json"
            onChange={(e) => open(e.currentTarget)}
          />
          <button
            className="secondary"
            disabled={!loaded || reading}
            onClick={() => file.current?.click()}
          >
            <Upload />
            {t("导入", "Import")}
          </button>
          <button
            className="secondary"
            disabled={!loaded || reading}
            onClick={save}
          >
            <Download />
            {t("导出", "Export")}
          </button>
        </div>
      )}
      {notice && (
        <div
          className={
            "row backup-notice " +
            (notice === "imported" ? "success" : "danger")
          }
          role="status"
        >
          {notice === "imported" && <Check />}
          {messages[notice]}
        </div>
      )}
    </section>
  );
}
