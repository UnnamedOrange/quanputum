import type { Text } from "../language";
import type { Phase } from "./queue";

const definitions = {
  queued: ["WJ", "等待评测", "Waiting", "neutral"],
  running: ["JG", "评测中", "Judging", "pending"],
  accepted: ["AC", "通过", "Accepted", "success"],
  wrong: ["WA", "答案错误", "Wrong Answer", "wrong"],
  "compile-error": ["CE", "编译错误", "Compile Error", "compile"],
  error: ["RE", "运行错误", "Runtime Error", "runtime"],
  timeout: ["TLE", "超出时间限制", "Time Limit Exceeded", "limit"],
  "output-limit": ["OLE", "超出输出限制", "Output Limit Exceeded", "limit"],
  "system-error": ["SE", "评测系统错误", "System Error", "system"],
  cancelled: ["CAN", "已取消", "Cancelled", "neutral"],
  interrupted: ["INT", "已中断", "Interrupted", "neutral"],
} as const satisfies Record<Phase, [string, string, string, string]>;

export const phases = Object.keys(definitions) as Phase[];

export function verdict(status: Phase, t: Text) {
  const [code, zh, en, tone] = definitions[status];
  return { code, label: t(zh, en), tone };
}
