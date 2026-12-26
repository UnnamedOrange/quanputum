import { Guide } from "./Guide";
import { useLanguage } from "./language";
import { paths, type Route } from "./routes";
import { Settings } from "./settings/Settings";

export function Page({ route }: { route: Route | undefined }) {
  const { t } = useLanguage();
  switch (route?.section) {
    case paths.home:
    case paths.guide:
      return <Guide />;
    case paths.settings:
      return <Settings />;
  }
  return (
    <main className="wrap empty">
      <h2>{t("页面不存在", "Page not found")}</h2>
      <a className="primary" href={paths.home}>
        {t("返回首页", "Go home")}
      </a>
    </main>
  );
}
