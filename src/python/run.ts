import type { Diagnostic, ExecutionError, Failure } from "../execution.ts";
import { limits, validate, type Circuit } from "../quantum/gates.ts";

export const timeLimitSeconds = 5;
export type RunResult = { output: string; pythonMs?: number } & (
  | ExecutionError
  | { circuits: Circuit[] }
);
export function runPython(
  source: string,
  widths: number[],
  signal: AbortSignal,
  onReady: () => void,
  language: "zh" | "en" = "zh",
): Promise<RunResult> {
  const t = (zh: string, en: string) => ({ zh, en });
  return new Promise((resolve) => {
    if (source.length > limits.characters || signal.aborted) {
      resolve({
        status: "error",
        error: signal.aborted
          ? t("执行已停止。", "Execution stopped.")
          : t("代码超出字符上限。", "Source exceeds the character limit."),
        output: "",
      });
      return;
    }
    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    });
    let started: number | undefined;
    const fail = (error: Diagnostic, status: Failure = "system-error") =>
      finish({ status, error, output: "" });
    const cancel = () => fail(t("执行已停止。", "Execution stopped."));
    let timer = setTimeout(
      () =>
        fail(
          t("Python 加载超时，请重试。", "Python load timed out. Try again."),
        ),
      45000,
    );
    function finish(value: RunResult) {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      worker.terminate();
      resolve({
        ...value,
        pythonMs:
          started === undefined
            ? undefined
            : Math.round(performance.now() - started),
      });
    }
    signal.addEventListener("abort", cancel, { once: true });
    worker.onerror = (event) =>
      fail(
        event.message ||
          t(
            "无法启动 Python，请刷新后重试。",
            "Python failed to start. Reload and retry.",
          ),
      );
    worker.onmessage = ({ data }) => {
      if (data?.ready && started === undefined) {
        started = performance.now();
        clearTimeout(timer);
        timer = setTimeout(
          () =>
            fail(
              t(
                `运行超过 ${timeLimitSeconds} 秒。请检查循环与递归。`,
                `Time limit exceeded (${timeLimitSeconds} s). Check loops and recursion.`,
              ),
              "timeout",
            ),
          timeLimitSeconds * 1000,
        );
        onReady();
        return;
      }
      try {
        if (typeof data.output !== "string")
          return fail(t("无效输出。", "Invalid output."));
        if (
          typeof data.error === "string" ||
          (typeof data.error?.zh === "string" &&
            typeof data.error?.en === "string")
        ) {
          finish(data);
          return;
        }
        if (
          !Array.isArray(data.circuits) ||
          data.circuits.length !== widths.length
        )
          return fail(t("电路数量不符。", "Incorrect circuit count."));
        data.circuits.forEach((c: Circuit, i: number) => {
          validate(c);
          if (c.width !== widths[i]) throw Error("Incorrect qubit count.");
        });
        finish(data);
      } catch (e) {
        fail(String(e), "error");
      }
    };
    worker.postMessage({
      source,
      widths,
      language,
      base: new URL(import.meta.env.BASE_URL + "python/", location.href).href,
    });
  });
}
