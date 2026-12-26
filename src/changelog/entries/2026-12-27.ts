import { paths } from "../../routes.ts";
import type { Change } from "../index";

export default [
  {
    href: paths.home,
    zh: {
      title: "量子计算入门路径",
      description:
        "从翻转一个量子比特到搭建量子电路，每题都从一个具体问题出发，推导需要的操作，再用电路验证。",
    },
    en: {
      title: "A path into quantum computing",
      description:
        "From a single flip to a complete circuit, each lesson starts with a question, derives the operation and shows how to test it.",
    },
  },
  {
    href: paths.guide,
    zh: {
      title: "27 种量子门的独立练习",
      description:
        "从手册中的调用示例进入对应练习。先预测门对输入态的作用，再运行电路验证。",
    },
    en: {
      title: "Individual lessons for 27 quantum gates",
      description:
        "Open a gate’s lesson from its example in the guide. Predict how it acts on the input state, then run the circuit to check.",
    },
  },
  {
    href: paths.problems,
    zh: {
      title: "随题自测与回顾",
      description:
        "每题都可以展开自测答案、逐条查看提示。遇到难点时可回到相关练习，通过后继续下一题。",
    },
    en: {
      title: "Self-checks and review",
      description:
        "Reveal a prediction and its explanation, work through hints one at a time or revisit an earlier exercise. Continue to the next problem after passing.",
    },
  },
] satisfies Change[];
