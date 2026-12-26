import type { Language } from "../identity.ts";

export const themes = ["system", "light", "dark"] as const;
export type Theme = (typeof themes)[number];
export const fontSizes = [14, 15, 16, 18, 20] as const;
export type FontSize = (typeof fontSizes)[number];
export interface Preferences {
  language: Language;
  theme: Theme;
  fontSize: FontSize;
  wrap: boolean;
  labWidth: number;
}
