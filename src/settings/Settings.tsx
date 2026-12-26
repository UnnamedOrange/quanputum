import { Monitor, Moon, Sun } from "lucide-react";
import { ChangelogLink } from "../changelog/Changelog";
import { Dialog } from "../components/Common";
import { useLanguage } from "../language";
import { Backup } from "./Backup";
import { fontSizes, themes, type FontSize } from "./model";
import { useEditorPreferences, useTheme } from "./preferences";
import "./settings.css";

export function Settings({ close }: { close?: () => void }) {
  const { lang, t, setLang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { fontSize, setFontSize, wrap, setWrap } = useEditorPreferences();
  const modes = {
    system: [Monitor, t("跟随系统", "System")],
    light: [Sun, t("浅色", "Light")],
    dark: [Moon, t("深色", "Dark")],
  } as const;
  const content = (
    <div className="settings">
      <section>
        <label className="setting">
          {t("语言", "Language")}
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value === "zh" ? "zh" : "en")}
          >
            <option value="zh">简体中文</option>
            <option value="en">English</option>
          </select>
        </label>
        <div className="setting">
          {t("主题", "Theme")}
          <div className="modes" role="group" aria-label={t("主题", "Theme")}>
            {themes.map((mode) => {
              const [Icon, label] = modes[mode];
              return (
                <button
                  className="row"
                  key={mode}
                  aria-pressed={theme === mode}
                  onClick={() => setTheme(mode)}
                >
                  <Icon />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <section>
        <h3>{t("编辑器", "Editor")}</h3>
        <label className="setting">
          {t("字号", "Font size")}
          <select
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value) as FontSize)}
          >
            {fontSizes.map((n) => (
              <option key={n} value={n}>
                {n} px
              </option>
            ))}
          </select>
        </label>
        <label className="setting">
          {t("自动换行", "Word wrap")}
          <input
            type="checkbox"
            role="switch"
            checked={wrap}
            onChange={(e) => setWrap(e.target.checked)}
          />
        </label>
      </section>
      <Backup />
      <section>
        <ChangelogLink inSettings onNavigate={close} />
      </section>
    </div>
  );
  const title = t("设置", "Settings");
  return close ? (
    <Dialog title={title} close={close}>
      {content}
    </Dialog>
  ) : (
    <main className="wrap settings-page">
      <h1>{title}</h1>
      <div className="panel">{content}</div>
    </main>
  );
}
