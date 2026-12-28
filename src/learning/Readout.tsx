import { useState } from "react";
import { SampleCounts } from "../components/Samples";
import { useLanguage } from "../language";
import { Choices } from "../workspace/Choices";
import type { CircuitAction } from "../workspace/CircuitAction";
import "./readout.css";
import { preparation, readings, type Sampling, type Source } from "./sampling";

const generator: Source = { start: 0, hadamard: true };
const sources: Source[] = [
  { start: 0, hadamard: false },
  { start: 1, hadamard: false },
  generator,
];

function Trials({ mode }: { mode: Sampling }) {
  const { t } = useLanguage();
  const [results, setResults] = useState<number[][]>([]);
  function run(n: 1 | 100) {
    setResults(sources.map((source) => readings(source, "z", mode, n)));
  }
  const count = results[0]?.length ?? 0;
  return (
    <>
      <div className="readout-actions row">
        <button type="button" className="secondary" onClick={() => run(1)}>
          {t("各测一次", "Measure once each")}
        </button>
        <button type="button" className="secondary" onClick={() => run(100)}>
          {t("各测 100 次", "Run 100 each")}
        </button>
      </div>
      <div className="readout-results" role="status" aria-atomic="true">
        {sources.map((source, i) => {
          const row = results[i] ?? [];
          const ones = row.reduce((total, n) => total + n, 0);
          return (
            <div key={i} className="readout-row">
              <div className="row between">
                <strong>
                  {source.hadamard
                    ? t("随机数发生器", "Random number generator")
                    : t(
                        "对照 · 起点 " + source.start,
                        "Control · start at " + source.start,
                      )}
                </strong>
                <div className="readout-counts">
                  {count === 0 ? (
                    t("等待测量", "Ready to measure")
                  ) : (
                    <SampleCounts counts={[count - ones, ones]} />
                  )}
                </div>
              </div>
              <div className="readout-strip" aria-hidden="true">
                {Array.from({ length: 16 }, (_, j) => (
                  <span key={j} data-value={row[j]}>
                    {row[j]}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <small className="trial-note">
        {count === 100
          ? t(
              "每组共测量 100 次。读到 1 的次数除以 100，就是这组实验中 1 出现的频率。",
              "Each group has 100 readings. Divide the number of ones by 100 to find their frequency in this group.",
            )
          : t(
              "一次测量只能给出一个读数。要估计出现 1 的概率，需要对相同方法制备的量子比特分别测量。",
              "One measurement gives a single reading. To estimate the probability of 1, measure independent qubits prepared in the same way.",
            )}
      </small>
    </>
  );
}

export function Readout({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<Sampling>("fresh");
  return (
    <div className="discovery readout">
      <div className="trial-heading">
        <Choices
          title={t("每组", "Each group")}
          values={["fresh", "same"]}
          value={mode}
          onChange={setMode}
          label={(v) =>
            v === "fresh"
              ? t("每次重新制备", "Prepare each time")
              : t("反复测同一份", "Reuse one qubit")
          }
        />
      </div>
      <Trials mode={mode} key={mode} />
      {action(
        preparation(generator, "z"),
        t("随机数发生器的电路", "Random number generator circuit"),
      )}
    </div>
  );
}
