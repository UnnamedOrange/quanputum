import type { ReactNode } from "react";
import type { Circuit } from "../quantum/gates";

export type CircuitAction = (circuit: Circuit, note?: string) => ReactNode;
