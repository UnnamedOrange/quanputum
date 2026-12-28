import { RotateCcw } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { useLanguage } from "../language";
import { rotate, type Rotation, type Vector } from "../quantum/bloch";
import { decimal } from "./amplitude";
import "./bloch.css";

const radius = 97;
const defaultView = 34;
const radians = Math.PI / 180;
const elevations = 18 * radians;
const steps = 72;

function projection(degrees: number) {
  const yaw = degrees * radians;
  const a = Math.cos(yaw),
    b = Math.sin(yaw),
    c = Math.cos(elevations),
    d = Math.sin(elevations);
  return ([x, y, z]: Vector, factor = 1) => {
    const side = b * x - a * y;
    return {
      x: radius * factor * (a * x + b * y),
      y: radius * factor * (d * side - c * z),
      depth: c * side + d * z,
    };
  };
}

type Point = ReturnType<ReturnType<typeof projection>>;
function coords(p: Point) {
  return p.x.toFixed(2) + " " + p.y.toFixed(2);
}
function curve(points: Point[], front?: boolean) {
  let drawing = false;
  return points
    .map((p) => {
      if (front !== undefined && front !== p.depth >= 0) {
        drawing = false;
        return "";
      }
      const command = drawing ? "L" : "M";
      drawing = true;
      return command + coords(p);
    })
    .join("");
}

function circle(axis: Vector, point: Vector) {
  return Array.from({ length: steps + 1 }, (_, i) =>
    rotate(point, { axis, angle: 2 * Math.PI }, i / steps),
  );
}

const grid: Vector[][] = [];
for (const angle of [-60, -30, 0, 30, 60]) {
  const t = radians * angle;
  grid.push(circle([0, 0, 1], [Math.cos(t), 0, Math.sin(t)]));
}
for (const angle of [0, 30, 60, 90, 120, 150]) {
  const t = radians * angle;
  grid.push(circle([Math.cos(t), Math.sin(t), 0], [0, 0, 1]));
}
const axes: Vector[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
function globe(view: number) {
  const project = projection(view);
  const lines = grid.map((line) => line.map((p) => project(p)));
  return (
    <>
      {([false, true] as const).map((front) => (
        <g key={String(front)} className={front ? "near" : "far"}>
          {lines.map((line, i) => (
            <path
              key={i}
              className={i === 2 ? "equator" : ""}
              d={curve(line, front)}
            />
          ))}
        </g>
      ))}
      <g className="cartesian">
        {axes.map((axis, i) => (
          <path
            key={i}
            d={
              "M" +
              coords(project(axis, -1.04)) +
              "L" +
              coords(project(axis, 1.08))
            }
          />
        ))}
      </g>
    </>
  );
}

interface Props {
  vector: Vector;
  // The last gate being inspected, not a measurement trajectory.
  orbit?: { start: Vector; rotation: Rotation; fraction: number };
  measureAlong?: "x" | "z";
  referencePoints?: readonly Vector[];
}

export function BlochSphere({
  vector,
  orbit,
  measureAlong,
  referencePoints,
}: Props) {
  const { t } = useLanguage();
  const [view, setView] = useState(defaultView);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const id = useId();
  const project = projection(view);
  const surface = useMemo(() => globe(view), [view]);
  const markers = useMemo(() => {
    if (!referencePoints) return null;
    const projectPoint = projection(view);
    return (
      <g className="sphere-references" fill="var(--blue)">
        {referencePoints.map((point, i) => {
          const { x, y, depth } = projectPoint(point);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1.8}
              fillOpacity={depth >= 0 ? 0.7 : 0.25}
            />
          );
        })}
      </g>
    );
  }, [referencePoints, view]);
  const p = project(vector);
  const length = Math.hypot(...vector);
  const distance = Math.hypot(p.x, p.y);
  const axis =
    orbit?.rotation.axis ??
    (measureAlong && axes[measureAlong === "x" ? 0 : 2]);
  const start = orbit?.start,
    rotation = orbit?.rotation;
  const arc = useMemo(() => {
    if (!start || !rotation) return [];
    const toScreen = projection(view);
    return Array.from({ length: steps + 1 }, (_, i) =>
      toScreen(rotate(start, rotation, i / steps)),
    );
  }, [start, rotation, view]);
  function turn(to: number) {
    setView(((Math.round(to) % 360) + 360) % 360);
  }
  const reset = t("还原视角", "Reset view");
  const labels: [Vector, string][] = [
    [[0, 0, 1], "|0⟩"],
    [[0, 0, -1], "|1⟩"],
    [[1, 0, 0], "|+⟩"],
    [[-1, 0, 0], "|−⟩"],
    [[0, 1, 0], "Y"],
  ];
  const description =
    t("布洛赫向量", "Bloch vector") +
    " (" +
    vector.map((n) => decimal(n, 3)).join(", ") +
    ")";
  return (
    <div className="bloch-globe">
      <svg
        viewBox="-136 -131 272 262"
        role="slider"
        tabIndex={0}
        aria-label={t("布洛赫球视角", "Bloch sphere view")}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={view}
        aria-valuetext={view + "°"}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          drag.current = { x: e.clientX, angle: view };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current && e.currentTarget.hasPointerCapture(e.pointerId))
            turn(
              drag.current.angle +
                ((e.clientX - drag.current.x) * 180) /
                  e.currentTarget.clientWidth,
            );
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onKeyDown={(e) => {
          const moves: Record<string, number> = {
            ArrowRight: view + 5,
            ArrowLeft: view - 5,
            ArrowUp: view + 5,
            ArrowDown: view - 5,
            Home: 0,
            End: 359,
          };
          if (Object.hasOwn(moves, e.key)) {
            e.preventDefault();
            turn(moves[e.key]);
          }
        }}
      >
        <title>{t("拖动旋转视角", "Drag to rotate the view")}</title>
        <defs>
          <radialGradient id={id} cx="35%" cy="26%" r="76%">
            <stop stopColor="var(--panel)" />
            <stop offset=".82" stopColor="var(--soft)" />
            <stop offset="1" stopColor="var(--blue)" stopOpacity=".14" />
          </radialGradient>
        </defs>
        <circle r={radius} fill={"url(#" + id + ")"} className="globe-shell" />
        {surface}
        {markers}
        {axis && (
          <path
            className="spin-axis"
            d={
              "M" +
              coords(project(axis, -1.13)) +
              "L" +
              coords(project(axis, 1.13))
            }
          />
        )}
        {orbit && arc.length > 0 && length > 1e-6 && (
          <>
            <path className="spin-path faint" d={curve(arc)} />
            <path
              className="spin-path"
              d={curve([...arc.slice(0, Math.ceil(orbit.fraction * steps)), p])}
            />
            <circle cx={arc[0].x} cy={arc[0].y} r={4} className="spin-start" />
          </>
        )}
        <circle r={3.3} className="vector-base" />
        {distance > 0.1 && (
          <g transform={"rotate(" + Math.atan2(p.y, p.x) / radians + ")"}>
            <path d={"M0 0H" + distance} className="vector-stem" />
            {distance > 14 && (
              <path
                className="vector-tip"
                transform={"translate(" + distance + " 0)"}
                d="M0 0L-14 -6L-11 0L-14 6Z"
              />
            )}
          </g>
        )}
        {distance <= 14 && (
          <circle className="vector-tip" cx={p.x} cy={p.y} r={5.5} />
        )}
        <g className="sphere-names">
          {labels.map(([dir, label]) => {
            const l = project(dir, 1.21);
            return (
              <text key={label} x={l.x} y={l.y} dy=".32em">
                {label}
              </text>
            );
          })}
        </g>
      </svg>
      <span className="sr-only">{description}</span>
      {view !== defaultView && (
        <button
          type="button"
          className="icon reset-view"
          title={reset}
          aria-label={reset}
          onClick={() => setView(defaultView)}
        >
          <RotateCcw />
        </button>
      )}
    </div>
  );
}
