export const identity = {
  zh: {
    name: "高不通",
    locale: "zh-CN",
    description: "用 Python 编写量子电路，观察量子态，逐题学习量子计算。",
  },
  en: {
    name: "quanputum",
    locale: "en",
    description:
      "Write quantum circuits in Python and explore their quantum states.",
  },
} as const;
export type Language = keyof typeof identity;

export const defaultLanguage: Language = navigator.language
  .toLowerCase()
  .startsWith("zh")
  ? "zh"
  : "en";
function initialLanguage() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("quanputum:language") ?? "null",
    );
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    /* Private browsing may restrict storage. */
  }
  return defaultLanguage;
}

export function applyIdentity(language: Language) {
  const { name, locale, description } = identity[language];
  document.documentElement.lang = locale;
  document.title = name;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description);
}

applyIdentity(initialLanguage());
