import { limits } from "../quantum/gates";
import { detailPath } from "../routes";
import { draftKey, saveAll, savedValue } from "../storage";

export const copyId = (topic: string) => "lab-" + topic;
export const copyPath = (topic: string) => detailPath("lab", "edit-" + topic);
export const widthKey = (id: string) =>
  id === "lab" ? "lab-width" : "lab-width:" + id;
export const seedKey = (id: string) => "lab-initial:" + id;

export function originalProgram(id: string) {
  const text = savedValue(seedKey(id));
  return typeof text === "string" ? text : undefined;
}

export function hasCopy(topic: string) {
  return typeof savedValue(draftKey(copyId(topic))) === "string";
}

export function keepChanges(id: string, source: string) {
  const draft = savedValue(draftKey(id));
  return (
    typeof draft === "string" &&
    draft !== source &&
    draft !== originalProgram(id)
  );
}

export function openCopy(topic: string, source: string, width: number) {
  const id = copyId(topic);
  saveAll([
    [draftKey(id), source],
    [seedKey(id), source],
    [widthKey(id), width],
  ]);
  window.location.hash = copyPath(topic);
}

export function snapshot(id: string) {
  if (!id.startsWith("lab-")) return;
  const initial = originalProgram(id);
  const width: unknown = savedValue(widthKey(id));
  if (
    initial !== undefined &&
    typeof width === "number" &&
    Number.isInteger(width) &&
    width >= 1 &&
    width <= limits.qubits
  )
    return { initial, width };
}
