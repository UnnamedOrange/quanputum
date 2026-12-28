import { Activity, lazy, Suspense, useState } from "react";
import { useLanguage } from "../language";
import type { Topic } from "../learning/topics";
import { Copies } from "./Copies";
import { copyId, originalProgram, widthKey } from "./drafts";
import { Frame } from "./Frame";

const Directory = lazy(() =>
  import("../learning/Directory").then((m) => ({ default: m.Directory })),
);
const Foundations = lazy(() =>
  import("../learning/Foundations").then((m) => ({ default: m.Foundations })),
);
const Workspace = lazy(() =>
  import("../workspace/Workspace").then((m) => ({ default: m.Workspace })),
);

export function Laboratory({
  guided,
  topic,
}: {
  guided: boolean;
  topic?: Topic;
}) {
  const { t } = useLanguage();
  const [previous, remember] = useState<{ lesson?: Topic; draft?: Topic }>({});
  const lesson = guided ? topic : previous.lesson;
  const draft = guided ? previous.draft : topic;
  if (lesson !== previous.lesson || draft !== previous.draft)
    remember({ lesson, draft });
  const id = draft ? copyId(draft.id) : "lab";
  return (
    <Frame
      guided={guided}
      returnTo={guided ? undefined : (draft?.id ?? lesson?.id)}
      draft={draft?.id}
    >
      <Suspense
        fallback={
          <section className="empty" aria-busy="true">
            {t("加载中…", "Loading…")}
          </section>
        }
      >
        {guided && !topic && <Directory />}
        {lesson && (
          <Activity mode={guided ? "visible" : "hidden"}>
            <Foundations key={lesson.id} topic={lesson} />
          </Activity>
        )}
        {!guided && (
          <Workspace
            key={id}
            lab={{
              id,
              initial: originalProgram(id),
              widthKey: widthKey(id),
              drafts: <Copies current={draft?.id} />,
            }}
          />
        )}
      </Suspense>
    </Frame>
  );
}
