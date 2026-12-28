import { Code2 } from "lucide-react";
import { useState } from "react";
import { Dialog } from "../components/Common";
import { useLanguage } from "../language";
import type { Circuit } from "../quantum/gates";
import { copyId, copyPath, keepChanges, openCopy } from "./drafts";
import { circuitProgram } from "./program";

export function OpenCircuit({
  topic,
  circuit,
  note,
}: {
  topic: string;
  circuit: Circuit;
  note?: string;
}) {
  const { t } = useLanguage();
  const [pending, setPending] = useState<string>();
  const id = copyId(topic);
  function transfer() {
    const source = circuitProgram(circuit);
    if (keepChanges(id, source)) setPending(source);
    else openCopy(topic, source, circuit.width);
  }
  return (
    <div className="open-circuit">
      {note && <small>{note}</small>}
      <button className="link" type="button" onClick={transfer}>
        <Code2 />
        {t("在自由实验中打开", "Open in Freeform")}
      </button>
      {pending && (
        <Dialog
          title={t("打开实验电路", "Open experiment circuit")}
          close={() => setPending(undefined)}
        >
          <p>
            {t(
              "你已编辑过这个实验的副本。重新载入会覆盖该副本。",
              "You edited this experiment’s copy. Reloading will replace those edits.",
            )}
          </p>
          <div className="row">
            <a
              className="secondary"
              href={copyPath(topic)}
              onClick={() => setPending(undefined)}
            >
              {t("打开已有副本", "Open saved copy")}
            </a>
            <button
              type="button"
              className="primary"
              onClick={() => {
                setPending(undefined);
                openCopy(topic, pending, circuit.width);
              }}
            >
              {t("重新载入", "Reload circuit")}
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
