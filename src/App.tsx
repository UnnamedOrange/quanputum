import {
  BookOpen,
  CircuitBoard,
  Settings as Gear,
  History,
  Languages,
  ListChecks,
  Moon,
  Route,
  Sun,
} from "lucide-react";
import { Suspense, useEffect, useLayoutEffect, useState } from "react";
import { Footer } from "./Footer";
import { Page } from "./Page";
import "./app.css";
import { applyIdentity } from "./identity";
import { useLanguage } from "./language";
import { CourseTrail } from "./learning/CourseTrail";
import { paths, resolveRoute } from "./routes";
import { Settings } from "./settings/Settings";
import { useTheme } from "./settings/preferences";
import { useStorageWarning } from "./storage";
import { useJournal } from "./submissions/journal";
import { active } from "./submissions/queue";

function App() {
  const [route, setRoute] = useState(() => resolveRoute(location.hash));
  const { dark, setTheme } = useTheme();
  const [settings, showSettings] = useState(false);
  const { lang, t, setLang, brand } = useLanguage();
  const journal = useJournal();
  const pending = journal.attempts.filter((r) => active(r.status)).length;
  const warning = useStorageWarning() || journal.temporary;
  useEffect(() => {
    const change = () => {
      showSettings(false);
      setRoute(resolveRoute(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useLayoutEffect(() => {
    applyIdentity(lang);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [lang, dark]);
  const links = [
    {
      href: paths.home,
      icon: Route,
      label: t("学习路径", "Learn"),
    },
    {
      href: paths.problems,
      icon: ListChecks,
      label: t("题库", "Problems"),
    },
    {
      href: paths.lab,
      icon: CircuitBoard,
      label: t("实验室", "Lab"),
    },
    {
      href: paths.history,
      icon: History,
      label: t("提交记录", "Submissions"),
    },
  ];
  const theme = dark ? t("浅色模式", "Light mode") : t("深色模式", "Dark mode");
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href={paths.home}>
            <img
              src={import.meta.env.BASE_URL + "quanputum-hands.svg"}
              alt=""
            />
            {brand}
          </a>
          <nav>
            {links.map(({ href, icon: Icon, label }) => (
              <a
                key={href}
                aria-current={route?.section === href ? "page" : undefined}
                href={href}
              >
                <Icon />
                {label}
                {href === paths.history && pending > 0 && (
                  <strong className="badge">{pending}</strong>
                )}
              </a>
            ))}
          </nav>
          <div className="tools">
            <a
              href={paths.guide}
              aria-current={route?.section === paths.guide ? "page" : undefined}
              aria-label={t("编程手册", "Guide")}
            >
              <BookOpen />
              <span>{t("编程手册", "Guide")}</span>
            </a>
            <button
              className="row lang"
              aria-label={t("Switch to English", "切换为中文")}
              title={t("English", "简体中文")}
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            >
              <Languages />
              {t("EN", "中")}
            </button>
            <button
              className="icon theme-toggle"
              title={theme}
              aria-label={theme}
              onClick={() => setTheme(dark ? "light" : "dark")}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="icon settings-toggle"
              aria-haspopup="dialog"
              aria-label={t("设置", "Settings")}
              title={t("设置", "Settings")}
              onClick={() =>
                route?.section === paths.settings
                  ? window.scrollTo(0, 0)
                  : showSettings(true)
              }
            >
              <Gear />
            </button>
          </div>
        </div>
      </header>
      {warning && (
        <p role="alert">
          {t(
            "存储空间不足，部分更改仅本次有效。",
            "Storage full. Some changes are temporary.",
          )}
        </p>
      )}
      <Suspense
        fallback={
          <main aria-busy="true" className="empty">
            {t("加载中…", "Loading…")}
          </main>
        }
      >
        {route &&
          route.section !== paths.home &&
          !(route.section === paths.problems && route.id) && (
            <CourseTrail route={route} />
          )}
        <Page route={route} />
      </Suspense>
      <Footer />
      {settings && <Settings close={() => showSettings(false)} />}
    </>
  );
}

export default App;
