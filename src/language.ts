import { defaultLanguage, identity, type Language } from "./identity";
import { chapterById, type ChapterId } from "./problems/course";
import type { Summary } from "./problems/model";
import { useStored } from "./storage";

export type Text = (zh: string, en: string) => string;

export function useLanguage() {
  const [saved, setLang] = useStored<Language>("language", defaultLanguage);
  const lang = saved === "zh" || saved === "en" ? saved : defaultLanguage;
  const t: Text = (zh, en) => (lang === "zh" ? zh : en);
  const unit = (id: ChapterId) => {
    const chapter = chapterById(id);
    return lang === "zh" ? chapter : chapter.en;
  };
  return {
    lang,
    setLang,
    t,
    brand: identity[lang].name,
    text: <T extends Summary>(problem: T): T["en"] =>
      lang === "zh" ? problem : problem.en,
    chapter: (id: ChapterId) => unit(id).title,
    topic: (id: ChapterId) => unit(id).topic,
  };
}
export const dates = (lang: Language) => (lang === "zh" ? "zh-CN" : "en-GB");
