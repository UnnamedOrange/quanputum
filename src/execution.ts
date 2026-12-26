export type Failure =
  | "compile-error"
  | "error"
  | "timeout"
  | "output-limit"
  | "system-error";

export type Diagnostic = string | { zh: string; en: string };

export interface ExecutionError {
  status: Failure;
  error: Diagnostic;
  line?: number;
}
