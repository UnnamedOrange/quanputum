import { Pause, Play } from "lucide-react";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLanguage } from "../language";
import { density, rotate, rotateState, type Vector } from "../quantum/bloch";
import type { Ensemble } from "../quantum/ensemble";
import type { Operation } from "../quantum/gates";
import type { Complex, State } from "../quantum/simulator";
import { amplitude, decimal } from "./amplitude";
import { BlochSphere } from "./BlochSphere";
import { Samples } from "./Samples";
import { moves, trajectory } from "./trajectory";

function scalar(value: Complex) {
  const [a, b] = value;
  if (Math.abs(b) < 1e-9 && Math.abs(Math.abs(a) - Math.SQRT1_2) < 1e-8)
    return (a < 0 ? "−" : "") + "1/√2";
  return amplitude(value, 3)
    .replaceAll("-", "−")
    .replace(/([+−]) /gu, "$1\u202f");
}

export function StateNumbers({
  vector,
  state,
}: {
  vector: Vector;
  state?: State;
}) {
  const { t } = useLanguage();
  const [matrix, setMatrix] = useState(false);
  const column = !!state && !matrix;
  return (
    <div className="state-data">
      {state ? (
        <button
          type="button"
          className="matrix-mode"
          title={t(
            "切换态向量与密度矩阵",
            "Switch between state vector and density matrix",
          )}
          onClick={() => setMatrix(!matrix)}
        >
          {column
            ? t("态向量", "State vector")
            : t("密度矩阵", "Density matrix")}{" "}
          <span aria-hidden="true">⇄</span>
        </button>
      ) : (
        <strong>{t("密度矩阵", "Density matrix")}</strong>
      )}
      {column ? (
        <dl
          className="column-vector"
          aria-label={t("各读数对应的振幅", "Amplitudes by outcome")}
        >
          {state.map((number, i) => (
            <Fragment key={i}>
              <dt>|{i}⟩</dt>
              <dd>{scalar(number)}</dd>
            </Fragment>
          ))}
        </dl>
      ) : (
        <>
          <div className="density-matrix">
            {density(vector).map((number, i) => (
              <span key={i}>{scalar(number)}</span>
            ))}
          </div>
          <div className="state-length">
            {t("箭头长度 ", "Length ")}
            {decimal(Math.hypot(...vector), 3)}
          </div>
        </>
      )}
    </div>
  );
}

export function Odds({
  index,
  chance,
}: {
  index: number | string;
  chance: number;
}) {
  const percent = decimal(Math.min(1, Math.max(0, chance)) * 100, 1) + "%";
  return (
    <div className="spin-probability">
      <span className="mono">P({index})</span>
      <span className="track" aria-hidden="true">
        <div style={{ width: percent }} />
      </span>
      <b>{percent}</b>
    </div>
  );
}

interface Props {
  vector: Vector;
  state?: State;
  note?: ReactNode;
  op?: Operation;
  repetitions?: number;
  samples?: Ensemble;
  measureAlong?: "x" | "z";
  diagram?: ReactNode;
  children?: ReactNode;
}

// Playback changes only the preview. A change of input or gate returns to
// its endpoint and stops any earlier animation, without moving the camera.
function usePlayback(key: string, duration: number) {
  const initial = { key, fraction: 1, origin: null as number | null };
  const [frame, setFrame] = useState(initial);
  if (frame.key !== key) setFrame(initial);
  const { fraction, origin } = frame;
  useEffect(() => {
    if (origin === null) return;
    const from = origin;
    const start = performance.now();
    let request: number;
    function tick(now: number) {
      const p = Math.min(1, from + Math.max(0, now - start) / duration);
      setFrame({ key, fraction: p, origin: p === 1 ? null : origin });
      if (p < 1) request = requestAnimationFrame(tick);
    }
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [key, origin, duration]);
  const seek = (p: number) => setFrame({ key, fraction: p, origin: null });
  function toggle() {
    if (origin !== null) seek(fraction);
    else {
      const p = fraction === 1 ? 0 : fraction;
      setFrame({ key, origin: p, fraction: p });
    }
  }
  return { fraction, playing: origin !== null, seek, toggle };
}

// Equivalent binary readout for a measurement along the chosen axis.
function preview(component: number): Ensemble {
  const p = Math.max(0, Math.min(1, (1 + component) / 2));
  return [
    {
      weight: p,
      state: [
        [1, 0],
        [0, 0],
      ],
    },
    {
      weight: 1 - p,
      state: [
        [0, 0],
        [1, 0],
      ],
    },
  ];
}

export function BlochPanel({
  vector,
  state,
  note,
  op,
  repetitions = 1,
  samples,
  measureAlong,
  diagram,
  children,
}: Props) {
  const { t } = useLanguage();
  const turns = useMemo(
    () => (op ? trajectory(vector, state, op, repetitions) : []),
    [op, repetitions, vector, state],
  );
  const key = JSON.stringify([op, repetitions, vector, state]);
  const { fraction, playing, seek, toggle } = usePlayback(
    key,
    1450 * Math.max(1, turns.length, repetitions),
  );
  const pos = Math.min(Math.floor(fraction * turns.length), turns.length - 1);
  const orbit = turns[pos] && {
    ...turns[pos],
    fraction: fraction * turns.length - pos,
  };
  const shown =
    fraction === 1 || !orbit
      ? vector
      : rotate(orbit.start, orbit.rotation, orbit.fraction);
  const values =
    fraction === 1 || !orbit?.input
      ? state
      : rotateState(orbit.input, orbit.rotation, orbit.fraction);
  const alongX = measureAlong === "x";
  const component = alongX ? shown[0] : shown[2];
  const progress = t("旋转进度", "Rotation progress");
  const name = op?.[0].toUpperCase();
  const angle = orbit
    ? decimal((orbit.rotation.angle * orbit.fraction * 180) / Math.PI, 0) + "°"
    : "";
  const hasPath = orbit && moves(orbit.start, orbit.rotation.axis);
  const playable = hasPath || turns.length > 1;
  return (
    <div className="bloch-panel">
      <div className="bloch-pair">
        {diagram ?? (
          <BlochSphere
            vector={shown}
            orbit={orbit}
            measureAlong={measureAlong}
          />
        )}
        <div className="spin-info">
          <StateNumbers vector={shown} state={values} />
          <div className="spin-odds">
            {measureAlong && (
              <strong>
                {alongX
                  ? t("先做 H 再测量", "Measure after H")
                  : t("直接测量", "Direct measurement")}
              </strong>
            )}
            <Odds index={0} chance={(1 + component) / 2} />
            <Odds index={1} chance={(1 - component) / 2} />
          </div>
        </div>
      </div>
      {!diagram && (
        <div className="spin-legend">
          <span>
            {t("布洛赫向量", "Bloch vector")}{" "}
            <b className="mono coordinates">
              ({shown.map((v) => decimal(v, 2).replace("-", "−")).join(", ")})
            </b>
          </span>
          {measureAlong && !orbit && (
            <span className="axis-label">
              {measureAlong.toUpperCase()}
              {t(" 测量轴", " measurement axis")}
            </span>
          )}
          {orbit && (
            <span className="axis-label">
              {name}
              {t(" 旋转轴", " axis")}
            </span>
          )}
          {hasPath && <span className="path-label">{t("轨迹", "Path")}</span>}
        </div>
      )}
      {orbit && playable && (
        <>
          <div className="spin-controls">
            <button type="button" className="link" onClick={toggle}>
              {playing ? <Pause /> : <Play />}
              {playing ? t("暂停", "Pause") : t("播放", "Play")}
            </button>
            <input
              type="range"
              min="0"
              max="1000"
              step="1"
              aria-label={progress}
              value={Math.round(fraction * 1000)}
              aria-valuetext={angle}
              onChange={(e) => seek(e.target.valueAsNumber / 1000)}
            />
            <output>
              {turns.length > 1 ? pos + 1 + "/" + turns.length + " · " : ""}
              {angle}
            </output>
          </div>
          {repetitions > 1 && (
            <div className="orbit-stops">
              {Array.from({ length: repetitions + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={fraction === i / repetitions}
                  onClick={() => seek(i / repetitions)}
                >
                  {i === 0 ? t("起点", "Start") : name + " × " + i}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      {fraction === 1 && children}
      {samples && (
        <Samples
          key={key + (measureAlong ?? "z") + (playing ? "playing" : fraction)}
          source={
            alongX
              ? preview(component)
              : fraction === 1
                ? samples
                : values
                  ? [{ weight: 1, state: values }]
                  : preview(component)
          }
          disabled={playing}
        />
      )}
      {note && (
        <small className="trial-note">
          {fraction === 1
            ? note
            : fraction === 0
              ? t(
                  "这是旋转前的状态。",
                  "This is the state before the rotation.",
                )
              : repetitions === 2 && fraction === 0.5
                ? t(
                    "刚转完第一个半圈。箭头停在赤道，两个直接读数各占一半。",
                    "The first half-turn ends on the equator. Either direct reading has probability ½.",
                  )
                : t(
                    "沿 Z 轴的分量是读到 0 与读到 1 的概率之差。旋转过程中，这两个概率随高度而变。",
                    "The Z component is the probability of 0 minus the probability of 1. During the rotation, these probabilities follow the height.",
                  )}
        </small>
      )}
    </div>
  );
}
