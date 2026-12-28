import { useMemo } from "react";
import { BlochSphere } from "../components/BlochSphere";
import { useLanguage } from "../language";
import { bloch, type Vector } from "../quantum/bloch";
import { meridian } from "./preparations";
import { signed } from "./readoutMap";
import { StatePlane } from "./StatePlane";

export type VectorView = "one" | "all" | "sphere";

function settings() {
  return ([1, -1] as const).flatMap((sign) =>
    Array.from({ length: 101 }, (_, n) => bloch(meridian(n / 100, sign))),
  );
}

export function VectorPlot({
  vector,
  view,
  axis,
}: {
  vector: Vector;
  view: VectorView;
  axis: "x" | "z";
}) {
  const [x, , z] = vector;
  const { t } = useLanguage();
  // Both views project the same set of independently prepared states.
  const showAll = view !== "one";
  const points = useMemo(() => (showAll ? settings() : []), [showAll]);
  if (view === "sphere")
    return (
      <figure className="vector-plot">
        <BlochSphere
          vector={vector}
          measureAlong={axis}
          referencePoints={points}
        />
        <figcaption className="mono">
          (x, y, z) = ({vector.map(signed).join(", ")})
        </figcaption>
      </figure>
    );
  return (
    <figure
      className="vector-plot"
      aria-label={t(
        "从正面看 X 和 Z 两个方向",
        "Front view of the X and Z axes",
      )}
    >
      <StatePlane>
        <g className="unit-marks">
          {[-1, 1].map((s) => (
            <g key={s}>
              <circle cx={s * 100} r={5} />
              <text x={s * 119} y="22">
                {signed(s)}
              </text>
              <circle cy={-s * 100} r={5} />
              <text x="-26" y={-s * 115 + 4}>
                {signed(s)}
              </text>
            </g>
          ))}
        </g>
        <g className="vector-settings">
          {points.map(([px, , pz], i) => (
            <circle key={i} cx={100 * px} cy={-100 * pz} r={1.9} />
          ))}
        </g>
        <path d={`M ${100 * x} 0 V${-100 * z} H0`} className="vector-guides" />
        <circle className="vector-point" cx={100 * x} cy={-100 * z} r={8} />
      </StatePlane>
      <figcaption className="mono">
        (x, z) = ({signed(x)}, {signed(z)})
      </figcaption>
    </figure>
  );
}
