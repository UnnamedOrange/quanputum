import { ChevronRight } from "lucide-react";
import { dates, useLanguage } from "../language";
import { paths } from "../routes";
import "./changelog.css";
import { changelog } from "./index";

export function ChangelogLink({
  inSettings,
  onNavigate,
}: {
  inSettings?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <a
      className={inSettings ? "setting" : undefined}
      href={paths.changelog}
      onClick={onNavigate}
    >
      {t("更新日志", "Changelog")}
      {inSettings && <ChevronRight />}
    </a>
  );
}

export function Changelog() {
  const { t, lang } = useLanguage();
  const formatter = new Intl.DateTimeFormat(dates(lang), {
    dateStyle: "long",
    timeZone: "UTC",
  });
  return (
    <main className="wrap changelog">
      <h1>{t("更新日志", "Changelog")}</h1>
      {changelog.map(({ date, changes }) => (
        <section key={date} aria-labelledby={date}>
          <h2 id={date}>
            <time dateTime={date}>{formatter.format(new Date(date))}</time>
          </h2>
          <ul className="panel">
            {changes.map((change) => {
              const { title, description } = change[lang];
              return (
                <li key={change.en.title}>
                  <h3>
                    {change.href ? (
                      <a href={change.href}>
                        {title}
                        <ChevronRight />
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
