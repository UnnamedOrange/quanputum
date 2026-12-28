import { Files } from "lucide-react";
import { useLanguage } from "../language";
import { studyNumber } from "../learning/path";
import { topics } from "../learning/topics";
import { paths } from "../routes";
import { copyPath, hasCopy } from "./drafts";

export function Copies({ current }: { current?: string }) {
  const { t } = useLanguage();
  const drafts = topics.filter((v) => hasCopy(v.id));
  if (!drafts.length) return null;
  return (
    <section className="panel lab-copies">
      <h2 className="lab-bar">
        <Files />
        {t("电路草稿", "Circuit drafts")}
      </h2>
      <div className="lab-body">
        <select
          aria-label={t("电路草稿", "Circuit drafts")}
          value={current ? copyPath(current) : paths.lab}
          onChange={(e) => {
            window.location.hash = e.target.value;
          }}
        >
          <option value={paths.lab}>{t("自由草稿", "Freeform draft")}</option>
          {drafts.map((v) => (
            <option key={v.id} value={copyPath(v.id)}>
              {studyNumber(v)} · {t(v.title[0], v.title[1])}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
