import { Code2, Orbit } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "../language";
import { detailPath, paths } from "../routes";
import { copyPath } from "./drafts";
import "./lab.css";

interface FrameProps {
  children: ReactNode;
  guided: boolean;
  returnTo?: string;
  draft?: string;
}
export function Frame({ children, guided, returnTo, draft }: FrameProps) {
  const { t } = useLanguage();
  return (
    <main className="wrap laboratory">
      <div className="lab-head row between">
        <h1>{t("实验室", "Lab")}</h1>
        <nav className="lab-modes" aria-label={t("实验模式", "Lab mode")}>
          <a
            href={
              returnTo
                ? detailPath("learn", returnTo)
                : detailPath("lab", "experiments")
            }
            aria-current={guided ? "page" : undefined}
          >
            <Orbit />
            {t("引导实验", "Guided")}
          </a>
          <a
            href={draft ? copyPath(draft) : paths.lab}
            aria-current={!guided ? "page" : undefined}
          >
            <Code2 />
            {t("自由实验", "Freeform")}
          </a>
        </nav>
      </div>
      {children}
    </main>
  );
}
