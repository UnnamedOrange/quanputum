interface MathEngine {
  startup: { promise: Promise<void> };
  typesetPromise: (elements: HTMLElement[]) => Promise<void>;
  typesetClear: (elements: HTMLElement[]) => void;
}

declare global {
  interface Window {
    MathJax?: MathEngine | Record<string, unknown>;
  }
}

let loading: Promise<MathEngine> | undefined;

function start() {
  const root = new URL(import.meta.env.BASE_URL + "mathjax/", location.href);
  const extensions = [
    "braket",
    "physics",
    "mathtools",
    "boldsymbol",
    "cancel",
    "cases",
    "mhchem",
  ];
  window.MathJax = {
    startup: { typeset: false },
    loader: {
      load: [...extensions.map((name) => "[tex]/" + name), "ui/safe"],
      paths: { mathjax: root.href.slice(0, -1), fonts: root.href + "fonts" },
    },
    tex: {
      packages: { "[+]": extensions },
      inlineMath: [
        ["$", "$"],
        ["\\(", "\\)"],
      ],
      displayMath: [
        ["$$", "$$"],
        ["\\[", "\\]"],
      ],
      processEscapes: true,
      macros: {
        ii: "\\mathrm{i}",
        CNOT: "\\operatorname{CX}",
        qreg: ["q_{#1}", 1],
      },
      maxMacros: 2000,
    },
    svg: { fontCache: "local" },
    options: { enableMenu: false },
  };
  return new Promise<MathEngine>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL("tex-svg.js", root).href;
    script.onload = () => {
      const engine = window.MathJax as MathEngine;
      if (!engine?.startup?.promise) {
        reject(Error("MathJax unavailable"));
        return;
      }
      engine.startup.promise.then(() => resolve(engine), reject);
    };
    script.onerror = () => reject(Error("Could not load MathJax"));
    document.head.append(script);
  });
}
export function loadMath() {
  return (loading ??= start().catch((error) => {
    loading = undefined;
    throw error;
  }));
}
