import { useEffect, useRef } from "react";
import { loadMath } from "./math";
import "./math.css";

function Typeset({ children }: { children: string }) {
  const host = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = host.current!;
    const content = document.createElement("span");
    content.textContent = children;
    node.replaceChildren(content);
    let disposed = false;
    const engine = loadMath();
    void engine
      .then(async (math) => {
        if (!disposed) await math.typesetPromise([content]);
      })
      .catch(() => {
        content.textContent = children;
      });
    return () => {
      disposed = true;
      void engine.then((math) => math.typesetClear([content])).catch(() => {});
    };
  }, [children]);
  return <span className="formula" ref={host} />;
}

// Only authored TeX goes through MathJax. Keep plain-text kets on one line.
export function Formula({ children }: { children: string }) {
  if (!children) return null;
  if (/\$|\\[([]|\\begin\{/.test(children))
    return <Typeset>{children}</Typeset>;
  return (
    <span className="formula">
      {children.split(/(\|[\p{L}\p{N}+−-]+⟩)/gu).map((part, i) =>
        i % 2 ? (
          <span className="ket" key={i}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
