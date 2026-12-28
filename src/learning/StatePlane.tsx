import type { ReactNode } from "react";
import "./state-plane.css";

// The centers of the three equal cells on either axis lie at −1, 0 and +1.
// The viewBox extends half a cell beyond both extremes to preserve this scale.
export function StatePlane({ children }: { children?: ReactNode }) {
  return (
    <svg className="state-plane" viewBox="-150 -150 300 300" aria-hidden="true">
      <path
        d="M -139 0 H139 M132 -6 L139 0 L132 6 M0 139 V-139 M-6 -132 L0 -139 L6 -132"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle r="3" fill="currentColor" />
      <text x="132" y="-12">
        x
      </text>
      <text x="15" y="-125">
        z
      </text>
      <text x="-15" y="23">
        0
      </text>
      {children}
    </svg>
  );
}
