import { useLanguage } from "../language";
import "./readout-table.css";
import { placements, signed, type MapStep, type PlotEntry } from "./readoutMap";
import type { Source } from "./sampling";
import { StatePlane } from "./StatePlane";

const rows = [1, 0, -1] as const;
const columns = [-1, 0, 1] as const;

export function Outcome({ value }: { value: number }) {
  const { t } = useLanguage();
  if (value === 0) return t("各半", "50/50");
  return value > 0 ? t("总是 0", "Always 0") : t("总是 1", "Always 1");
}

function ScaleLabel({ value, plot }: { value: number; plot: boolean }) {
  return (
    <>
      <Outcome value={value} />
      {plot && <b className="mono">{signed(value)}</b>}
    </>
  );
}

function usePreparationName({ start, hadamard }: Source) {
  const { t } = useLanguage();
  return hadamard
    ? t("起点 " + start + "，加一次 H", "Start at " + start + " and apply H")
    : t("起点 " + start + "，不加门", "Start at " + start + " with no gate");
}

function EntryButton({
  source,
  selected,
  plot,
  onChoose,
}: {
  source: Source;
  selected: boolean;
  plot: boolean;
  onChoose: (source: Source) => void;
}) {
  const { t } = useLanguage();
  const description = usePreparationName(source);
  const name = source.hadamard
    ? source.start + " → H"
    : t("起点 ", "Start ") + source.start;
  return (
    <button
      type="button"
      title={description}
      aria-label={description}
      aria-pressed={selected}
      onClick={() => onChoose(source)}
    >
      {plot ? <span className="map-dot" /> : name}
    </button>
  );
}

export function ReadoutTable({
  record,
  step,
  onChoose,
}: {
  record: PlotEntry;
  step: MapStep;
  onChoose: (source: Source) => void;
}) {
  const { t } = useLanguage();
  const split = step !== "row";
  const plot = step === "point";
  const groups = split ? columns : [null];
  const name = usePreparationName(record.source);
  return (
    <figure className="position-map" data-step={step}>
      <div className="map-frame">
        <table
          aria-label={t(
            "四种制备的测量结果",
            "Measurements for four preparations",
          )}
        >
          <thead>
            <tr>
              <th rowSpan={split ? 2 : 1} scope="col" className="map-y-title">
                {t("直接测量", "Direct")}
                {plot && <b>{t("行 z", "Row z")}</b>}
              </th>
              <th colSpan={groups.length} scope={split ? "colgroup" : "col"}>
                {split
                  ? t("多加一个 H 再测", "After extra H")
                  : t("制备方法", "Preparation")}
                {plot && <b>{t("列 x", "Column x")}</b>}
              </th>
            </tr>
            {split && (
              <tr>
                {columns.map((x) => (
                  <th
                    scope="col"
                    key={x}
                    className={record.column === x ? "map-column" : undefined}
                  >
                    <ScaleLabel value={x} plot={plot} />
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {rows.map((z) => (
              <tr key={z} className={z === record.row ? "map-row" : undefined}>
                <th scope="row">
                  <ScaleLabel value={z} plot={plot} />
                </th>
                {groups.map((x) => (
                  <td
                    key={x ?? "all"}
                    className={x === record.column ? "map-column" : undefined}
                  >
                    <div className="map-options">
                      {placements
                        .filter(
                          (p) => p.row === z && (x === null || p.column === x),
                        )
                        .map((p) => (
                          <EntryButton
                            key={p.id}
                            source={p.source}
                            plot={plot}
                            selected={p.id === record.id}
                            onChoose={onChoose}
                          />
                        ))}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {plot && <StatePlane />}
      </div>
      <figcaption>
        {name}
        {plot && (
          <span className="mono">
            (x, z) = ({signed(record.column)}, {signed(record.row)})
          </span>
        )}
      </figcaption>
    </figure>
  );
}
