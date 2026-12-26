import { CodeXml } from "lucide-react";
import { ChangelogLink } from "./changelog/Changelog";
import "./footer.css";
import { useLanguage } from "./language";

const repository = "https://github.com/UnnamedOrange/quanputum";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="wrap">
        <span>
          © 2026 <a href="https://github.com/UnnamedOrange">UnnamedOrange</a>
        </span>
        <ChangelogLink />
        <a href={repository}>
          <CodeXml />
          {t("源代码", "Source code")}
        </a>
        <a href="https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE">
          MITNC-1.0
        </a>
        <a
          target="_blank"
          rel="noreferrer"
          href={import.meta.env.BASE_URL + "THIRD-PARTY-NOTICES.txt"}
        >
          {t("第三方声明", "Third-party notices")}
        </a>
      </div>
    </footer>
  );
}
