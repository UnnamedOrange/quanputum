import { detailPath, paths } from "../../routes.ts";
import type { Change } from "../index";

export default [
  {
    href: detailPath("lab", "experiments"),
    zh: {
      title: "24 个引导实验",
      description:
        "从第一次测量开始，试着用一行代码翻转读数。每组实验都通向一道编程题，学习路径会记住上次完成的实验。",
    },
    en: {
      title: "24 guided experiments",
      description:
        "Take your first measurement, then flip the result with one line of code. Each sequence leads to a coding exercise. The learning path remembers which experiments you finished.",
    },
  },
  {
    href: detailPath("learn", "coordinates"),
    zh: {
      title: "态向量与布洛赫球",
      description:
        "从两种测量的概率算出坐标，在布洛赫球上查看 X 和 H 如何改变量子态。在两次 H 之间插入一次测量，观察干涉怎样变化。",
    },
    en: {
      title: "State vectors and the Bloch sphere",
      description:
        "Plot a state using two measurement settings and see how X and H move it on the Bloch sphere. Compare two H gates with and without a measurement between them.",
    },
  },
  {
    href: paths.lab,
    zh: {
      title: "在自由实验中编辑电路",
      description:
        "把引导实验中选定的起点和操作带入编辑器。每个实验都有独立草稿，草稿和实验进度都可以随学习数据导入、导出。",
    },
    en: {
      title: "Edit a circuit in Freeform",
      description:
        "Open a guided experiment in the editor with its selected input and gates. Each experiment has its own draft. You can export and import drafts along with experiment progress.",
    },
  },
] satisfies Change[];
