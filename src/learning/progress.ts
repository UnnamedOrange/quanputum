import { useStored } from "../storage";
import { topics, type Topic } from "./topics";

export const studyKey = "completed-experiments";

export function studyLocation(topic: Topic) {
  return "learn-" + topic.id;
}

export function useLearningPlace() {
  const [last] = useStored("last", "");
  return { last, study: topics.find((topic) => studyLocation(topic) === last) };
}

export function useStudies() {
  const [saved, save] = useStored<string[]>(studyKey, []);
  const completed = new Set<string>(
    topics.filter((topic) => saved.includes(topic.id)).map((topic) => topic.id),
  );
  function finish(topic: Topic) {
    if (!completed.has(topic.id)) save([...completed, topic.id]);
  }
  return { completed, finish };
}
