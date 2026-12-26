import { paths } from "../../routes.ts";
import type { Change } from "../index";

export default [
  {
    href: paths.history,
    zh: {
      title: "提交记录与用例详情",
      description:
        "逐个查看用例的判题结果、输入态和输出态。打开一条记录即可恢复当时提交的代码。",
    },
    en: {
      title: "Submission history and test cases",
      description:
        "Review the verdict, input state and output state for each case. Open a submission to restore its code.",
    },
  },
  {
    href: paths.lab,
    zh: {
      title: "电路单步调试",
      description:
        "在实验室逐门执行电路，查看每一步的振幅和测量概率，也可以指定采样次数。",
    },
    en: {
      title: "Step through a circuit",
      description:
        "Inspect amplitudes and measurement probabilities after each gate in the lab, then choose how many samples to draw.",
    },
  },
  {
    href: paths.settings,
    zh: {
      title: "学习数据导入与导出",
      description:
        "在设置中备份草稿、收藏和提交记录。导入前可预览变更，选择如何处理冲突。",
    },
    en: {
      title: "Import and export",
      description:
        "Back up drafts, bookmarks and submissions in Settings. Preview changes and resolve conflicts before importing.",
    },
  },
] satisfies Change[];
