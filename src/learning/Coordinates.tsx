import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SampleCounts } from "../components/Samples";
import { decimal } from "../components/amplitude";
import { useLanguage } from "../language";
import { repeat } from "../quantum/ensemble";
import { Choices } from "../workspace/Choices";
import type { CircuitAction } from "../workspace/CircuitAction";
import { Outcome, ReadoutTable } from "./ReadoutTable";
import "./coordinates.css";
import { placements, signed, type MapStep, type PlotEntry } from "./readoutMap";
import { measurement, preparation, type Axis, type Source } from "./sampling";

type Measurement = ReturnType<typeof measurement>;

function Reading({
  measurement,
  counts,
}: {
  measurement: Measurement;
  counts?: number[];
}) {
  const { t } = useLanguage();
  if (counts) return <SampleCounts counts={counts} />;
  if (measurement.coordinate === 0) return t("0 和 1 各半", "0 or 1, 50/50");
  return <Outcome value={measurement.coordinate} />;
}

function MeasurementLabel({ axis }: { axis: Axis }) {
  const { t } = useLanguage();
  return axis === "z"
    ? t("直接测量", "Measure directly")
    : t("多加一个 H 再测", "Add H and measure");
}
function Meter({
  source,
  z,
  x,
}: {
  source: Source;
  z: Measurement;
  x: Measurement;
}) {
  const { t } = useLanguage();
  const [last, setLast] = useState<{
    shots: 1 | 100;
    z: number[];
    x: number[];
  }>();
  function run(shots: 1 | 100) {
    setLast({ shots, z: repeat(z.state, shots), x: repeat(x.state, shots) });
  }
  return (
    <section className="coordinate-meter">
      <div className="row between">
        <h3>
          {!last
            ? t("可能的读数", "Possible readings")
            : last.shots === 1
              ? t("本次读数", "Latest readings")
              : t("100 次读数", "100 readings")}
        </h3>
        <div className="row">
          <button type="button" className="shot" onClick={() => run(1)}>
            {t("各测一次", "Run once each")}
          </button>
          <button type="button" className="shot" onClick={() => run(100)}>
            {t("各测 100 次", "Run 100 each")}
          </button>
        </div>
      </div>
      <div className="coordinate-readings" role="status" aria-atomic="true">
        {[z, x].map((setting) => (
          <div key={setting.axis}>
            <span>
              <MeasurementLabel axis={setting.axis} />
            </span>
            <div className="reading-circuit">
              <span>
                {t("起点 ", "Start ")}
                {source.start}
              </span>
              {source.hadamard && <span> → H</span>}
              {setting.axis === "x" && <b> → H</b>}
            </div>
            <strong>
              <Reading measurement={setting} counts={last?.[setting.axis]} />
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function Location({
  axis,
  coordinate,
}: Pick<Measurement, "axis" | "coordinate">) {
  const { t } = useLanguage();
  if (axis === "z") {
    if (coordinate === 0) return t("中间一行", "middle row");
    return coordinate > 0
      ? t("最上一行", "top row")
      : t("最下一行", "bottom row");
  }
  if (coordinate === 0) return t("中间一列", "middle column");
  return coordinate > 0
    ? t("最右一列", "right column")
    : t("最左一列", "left column");
}

function Placement({
  result,
  numbers,
}: {
  result: Measurement;
  numbers: boolean;
}) {
  const { t } = useLanguage();
  const { axis, zero, one, coordinate } = result;
  return (
    <div className="reading-axis" data-axis={axis}>
      <div className="row">
        <span>
          {axis === "z"
            ? t("直接测量", "Direct")
            : t("加 H 再测", "After extra H")}
        </span>
        <ArrowRight aria-hidden="true" />
        <span>
          <Outcome value={coordinate} />
        </span>
        <ArrowRight aria-hidden="true" />
        <strong>
          <Location axis={axis} coordinate={coordinate} />
        </strong>
      </div>
      {numbers && (
        <div className="axis-calculation mono">
          <span>{axis} = </span>
          <span>
            <span className="sr-only">
              {t("读到 0 的概率", "Probability of 0")}
            </span>
            <b>{decimal(100 * zero, 1)}%</b>
          </span>
          {" − "}
          <span>
            <span className="sr-only">
              {t("读到 1 的概率", "Probability of 1")}
            </span>
            <b>{decimal(100 * one, 1)}%</b>
          </span>
          {" = "}
          <output>{signed(coordinate)}</output>
        </div>
      )}
    </div>
  );
}

function StepGuide({ record, step }: { record: PlotEntry; step: MapStep }) {
  const { t } = useLanguage();
  const { source, z, x } = record;
  return (
    <div className="map-guide" aria-live="polite" aria-atomic="true">
      {step === "row" && (
        <>
          <h3>{t("直接测，哪两种分不开？", "Which two look the same?")}</h3>
          <p>
            {t(
              "直接测量时，读到 0 的概率越大，位置越高。概率为 100%、50% 和 0% 时，位置分别在最高处、中间和最低处。",
              "A greater probability of reading 0 directly means a higher position. Probabilities of 100%, 50% and 0% correspond to the top, middle and bottom.",
            )}
          </p>
          <Placement result={z} numbers={false} />
          <p>
            {t(
              "从 0 和 1 出发各做一次 H，直接测量时读到 0 的概率都是 50%。两个状态的高度相同，单靠高度能分清起点吗？",
              "Starting at 0 or 1 and applying H gives the same 50% chance of 0 on direct measurement. Can height alone distinguish the two starting states?",
            )}
          </p>
        </>
      )}
      {step === "column" && (
        <>
          <h3>
            {t("再用另一种测法分列", "Use a second measurement for columns")}
          </h3>
          <p>
            {t(
              "另取一组同样制备的量子比特，多做一个 H 再测。读到 0 的概率越大，位置越靠右。",
              "Take a fresh group prepared the same way. Apply an extra H before measurement. The greater the probability of 0, the farther right the position.",
            )}
          </p>
          <Placement result={z} numbers={false} />
          <Placement result={x} numbers={false} />
          <p>
            {source.hadamard
              ? t(
                  "第二个 H 恢复了起点。原来从 1 开始的放在左边，从 0 开始的放在右边。",
                  "The second H restores the input. The two states that shared a row now occupy opposite columns.",
                )
              : t(
                  "只做了一个 H，两种读数各半。起点 0 和起点 1 同列，靠上下区分。",
                  "One H gives equal chances. Both inputs lie in the middle column, one above the other.",
                )}
          </p>
        </>
      )}
      {step === "point" && (
        <>
          <h3>{t("把格子里的名字换成点", "Replace each name with a point")}</h3>
          <p>
            {t(
              "把中间的行和列都记为 0。向右或向上一格是 +1，向左或向下一格是 −1。坐标先写列 x，再写行 z。",
              "Start at 0 in the center. One step right or up is +1. One step left or down is −1. Write the column x first, then the row z.",
            )}
          </p>
          <Placement result={x} numbers />
          <Placement result={z} numbers />
          <p>
            {t(
              "用读到 0 的概率减去读到 1 的概率，正好得到这套刻度。读数只有 0 和 1，坐标可以是负数。",
              "Each coordinate is the chance of 0 minus the chance of 1. A coordinate can be negative. The instrument still reads 0 or 1.",
            )}
          </p>
        </>
      )}
    </div>
  );
}

function MapStudy({
  record,
  onChoose,
}: {
  record: PlotEntry;
  onChoose: (source: Source) => void;
}) {
  const { t } = useLanguage();
  const [step, setStep] = useState<MapStep>("row");
  return (
    <div className="coordinate-demo">
      <div className="map-steps">
        <Choices
          title={t("画图", "Plot")}
          values={["row", "column", "point"] as const}
          value={step}
          onChange={setStep}
          label={(v) =>
            v === "row"
              ? t("1 分行", "1 Rows")
              : v === "column"
                ? t("2 分列", "2 Columns")
                : t("3 画点", "3 Points")
          }
        />
      </div>
      <div className="map-work">
        <ReadoutTable record={record} onChoose={onChoose} step={step} />
        <div className="map-instructions">
          <StepGuide record={record} step={step} />
          <button
            type="button"
            className="map-advance link"
            onClick={() =>
              setStep(
                step === "row" ? "column" : step === "column" ? "point" : "row",
              )
            }
          >
            {step === "point" ? (
              <>
                <ArrowLeft />
                {t("从分行再看一次", "Replay from the rows")}
              </>
            ) : (
              <>
                {step === "row"
                  ? t("按第二种测法分列", "Add columns")
                  : t("在原来的格子里画点", "Plot the points")}
                <ArrowRight />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Coordinates({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [source, setSource] = useState<Source>({ start: 1, hadamard: true });
  const { start, hadamard } = source;
  const record = placements.find(
    (p) => p.source.start === start && p.source.hadamard === hadamard,
  )!;
  return (
    <div className="discovery">
      <div className="trial-heading">
        <Choices
          title={t("起点", "Start")}
          values={[0, 1] as const}
          value={start}
          onChange={(v) => setSource({ start: v, hadamard })}
          label={String}
        />
        <Choices
          title={t("制备时", "Preparation")}
          values={["none", "h"] as const}
          value={hadamard ? "h" : "none"}
          onChange={(v) => setSource({ start, hadamard: v === "h" })}
          label={(g) =>
            g === "none"
              ? t("不加门", "No gate")
              : t("加一次 H", "Apply H once")
          }
        />
      </div>
      <Meter key={record.id} source={source} x={record.x} z={record.z} />
      <MapStudy record={record} onChoose={setSource} />
      <small className="trial-note">
        {t(
          "坐标由理论概率决定。两种结果各有一半机会时，即使 100 次测量中出现 48 个 0 和 52 个 1，理论概率之差仍然为 0。",
          "Coordinates use theoretical probabilities. For equally likely outcomes, the difference is still 0 even if 100 trials give 48 zeros and 52 ones.",
        )}
      </small>
      {action(
        preparation(source, "x"),
        t("多加一个 H 再测的电路", "Circuit with the extra H before readout"),
      )}
    </div>
  );
}
