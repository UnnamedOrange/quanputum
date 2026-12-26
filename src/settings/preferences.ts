import { useSyncExternalStore } from "react";
import { savedValue, useStored } from "../storage";
import { fontSizes, themes, type FontSize, type Theme } from "./model";

function media(query: string) {
  const list = matchMedia(query);
  return {
    subscribe(callback: () => void) {
      list.addEventListener("change", callback);
      return () => list.removeEventListener("change", callback);
    },
    current: () => list.matches,
  };
}
const scheme = media("(prefers-color-scheme: dark)");
const narrow = media("(max-width: 520px), (horizontal-viewport-segments: 2)");
export function useTheme() {
  const systemDark = useSyncExternalStore(scheme.subscribe, scheme.current);
  const legacy = savedValue("dark");
  const [value, setTheme] = useStored<Theme>(
    "theme",
    typeof legacy === "boolean" ? (legacy ? "dark" : "light") : "system",
  );
  const theme = themes.includes(value) ? value : "system";
  return {
    theme,
    setTheme,
    dark: theme === "system" ? systemDark : theme === "dark",
  };
}

export function useEditorPreferences() {
  const [value, setFontSize] = useStored<FontSize>("font-size", 15);
  const compact = useSyncExternalStore(narrow.subscribe, narrow.current);
  const [wrap, setWrap] = useStored("wrap", compact);
  const fontSize = fontSizes.includes(value) ? value : 15;
  return { fontSize, setFontSize, wrap, setWrap };
}
