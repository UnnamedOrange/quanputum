import { topics, type Topic } from "./topics.ts";

export function studiesFor(exercise: string) {
  return topics.filter((item) => item.exercise === exercise);
}

// An experiment is a preparation for one specific exercise. Never send
// someone past the associated programming task to the next experiment.
export function nextStep(topic: Topic) {
  const group = studiesFor(topic.exercise);
  const index = group.findIndex((item) => item.id === topic.id);
  return { group, index, previous: group[index - 1], next: group[index + 1] };
}

export function pendingStudy(exercise: string, finished: ReadonlySet<string>) {
  return topics.find(
    (item) => item.exercise === exercise && !finished.has(item.id),
  );
}

export function studyNumber(topic: Topic) {
  return String(topics.findIndex((item) => item.id === topic.id) + 1).padStart(
    2,
    "0",
  );
}
