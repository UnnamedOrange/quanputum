import { Bookmark, Check, CircleDashed, CircleDot, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { useLanguage } from "../language";
import { levels, type Problem } from "../problems/model";
import { useStars } from "../storage";

export function Difficulty({ level }: { level: Problem["level"] }) {
  const { t } = useLanguage();
  const i = levels.indexOf(level);
  return (
    <span className={"level level" + i}>
      {t(level, ["Easy", "Medium", "Hard"][i])}
    </span>
  );
}
export function Star({ id }: { id: string }) {
  const [stars, setStars] = useStars();
  const { t } = useLanguage();
  const on = stars.includes(id);
  const title = on ? t("取消收藏", "Remove bookmark") : t("收藏", "Bookmark");
  return (
    <button
      className={"icon star" + (on ? " selected" : "")}
      title={title}
      aria-label={title}
      aria-pressed={on}
      onClick={() =>
        setStars(on ? stars.filter((x) => x !== id) : [...stars, id])
      }
    >
      <Bookmark fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Status({ done, tried }: { done: boolean; tried: boolean }) {
  const { t } = useLanguage();
  const label = done
    ? t("已通过", "Solved")
    : tried
      ? t("尝试中", "Attempted")
      : t("未开始", "Not started");
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={"status " + (done ? "solved" : tried ? "attempted" : "")}
    >
      {done ? <Check /> : tried ? <CircleDot /> : <CircleDashed />}
    </span>
  );
}
export function Dialog({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-inner">
        <div className="row between">
          <h2>{title}</h2>
          <button
            className="icon"
            onClick={close}
            aria-label={t("关闭", "Close")}
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
