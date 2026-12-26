import { Languages, Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";
import { Footer } from "./Footer";
import "./app.css";
import { applyIdentity } from "./identity";
import { useLanguage } from "./language";
import { paths } from "./routes";
import { useTheme } from "./settings/preferences";
import { useStorageWarning } from "./storage";

function App() {
  const { dark, setTheme } = useTheme();
  const { lang, t, setLang, brand } = useLanguage();
  const warning = useStorageWarning();
  useLayoutEffect(() => {
    applyIdentity(lang);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [lang, dark]);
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
          <div className="tools">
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
      <Footer />
    </>
  );
}

export default App;
