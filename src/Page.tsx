import { lazy } from "react";
import { Guide } from "./Guide";
import { History } from "./History";
import { Home } from "./Home";
import { Library } from "./Library";
import { Changelog } from "./changelog/Changelog";
import { hasCopy } from "./lab/drafts";
import { useLanguage } from "./language";
import { topics } from "./learning/topics";
import { problemsById } from "./problems";
import { paths, type Route } from "./routes";
import { Settings } from "./settings/Settings";

const Laboratory = lazy(() =>
  import("./lab/Laboratory").then((m) => ({ default: m.Laboratory })),
);
const Workspace = lazy(() =>
  import("./workspace/Workspace").then((m) => ({ default: m.Workspace })),
);

export function Page({ route }: { route: Route | undefined }) {
  const { t } = useLanguage();
  switch (route?.section) {
    case paths.home:
      return <Home />;
    case paths.guide:
      return <Guide />;
    case paths.settings:
      return <Settings />;
    case paths.lab: {
      if (!route.id) return <Laboratory guided={false} />;
      if (route.id === "experiments") return <Laboratory guided />;
      const topic = topics.find((v) => v.id === route.id);
      if (topic) return <Laboratory guided topic={topic} />;
      const copy = topics.find((v) => "edit-" + v.id === route.id);
      if (copy && hasCopy(copy.id))
        return <Laboratory guided={false} topic={copy} />;
      break;
    }
    case paths.problems: {
      if (route.id) {
        const problem = problemsById.get(route.id);
        if (problem)
          return <Workspace key={problem.id} lesson={problem.load()} />;
        break;
      }
      return <Library />;
    }
    case paths.history:
      return <History id={route.id} />;
    case paths.changelog:
      return <Changelog />;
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
