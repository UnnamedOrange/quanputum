import { basics } from "./lessons/basics.ts";
import { circuits } from "./lessons/circuits.ts";
import { controls } from "./lessons/controls.ts";
import { phases } from "./lessons/phases.ts";
import { rotations } from "./lessons/rotations.ts";
import type { Principle } from "./principle.ts";
import type { Topic } from "./topics.ts";
export const principles: Record<Topic["id"], Principle> = {
  ...basics,
  ...phases,
  ...controls,
  ...rotations,
  ...circuits,
};
