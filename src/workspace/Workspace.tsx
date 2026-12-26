import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  FileCode2,
  LoaderCircle,
  Play,
  RotateCcw,
  Send,
  Square,
} from "lucide-react";
import { use, useEffect, useRef, useState, type ReactNode } from "react";
import { Dialog } from "../components/Common";
import { Editor, type EditorHandle } from "../components/Editor";
import { useLanguage } from "../language";
import { problems } from "../problems";
import { chapterNumber } from "../problems/course";
import { program, type Problem } from "../problems/model";
import { limits } from "../quantum/gates";
import { detailPath, paths } from "../routes";
import { useEditorPreferences } from "../settings/preferences";
import { draftKey, save, useStored } from "../storage";
import { Lab } from "./Lab";
import { Result } from "./Result";
import { Task } from "./Task";
import { useRunner } from "./useRunner";
import "./workspace.css";

function download(source: string, id: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([source], { type: "text/x-python" }),
  );
  link.download = id + ".py";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

interface LabOptions {
  id: string;
  initial?: string;
  widthKey: string;
  drafts: ReactNode;
}
export function Workspace({
  lesson,
  lab,
}: {
  lesson?: Promise<Problem>;
  lab?: LabOptions;
}) {
  const problem = lesson && use(lesson);
  const { t, chapter } = useLanguage();
  const unit = problem && chapterNumber(problem.chapter);
  const { fontSize, wrap } = useEditorPreferences();
  const id = problem?.id ?? lab?.id ?? "lab";
  const initial =
    lab?.initial ??
    program(
      problem
        ? (problem.starter ?? t("# 在此构建电路", "# Build the circuit here"))
        : "qc.h(0)\nfor i in range(1, n):\n    qc.cx(0, i)",
    );
  const [source, setSource] = useStored(draftKey(id), initial);
  const editor = useRef<HTMLDivElement>(null);
  const codeEditor = useRef<EditorHandle>(null);
  const [pending, setPending] = useState<string>();
  const [storedWidth, setWidth] = useStored(lab?.widthKey ?? "lab-width", 2);
  const width =
    Number.isInteger(storedWidth) &&
    storedWidth >= 1 &&
    storedWidth <= limits.qubits
      ? storedWidth
      : 2;
  const [index, setIndex] = useState(0);
  const example = problem?.cases[index];
  const { report, submission, busy, execute, stop, clear } = useRunner(
    source,
    problem,
    example,
  );
  const size = example?.width ?? width;
  const position = problem
    ? problems.findIndex((p) => p.id === problem.id)
    : -1;
  const reset = t("重置代码", "Reset code");
  const exportLabel = t("下载 Python 文件", "Download Python file");
  useEffect(() => {
    if (problem) save("last", problem.id);
  }, [problem]);
  function showEditor() {
    editor.current?.scrollIntoView({ block: "start" });
  }
  function load(code: string) {
    stop();
    setSource(code);
    setPending(undefined);
    clear();
    if (matchMedia("(max-width:900px)").matches) showEditor();
  }
  function replace(code: string) {
    if (source !== initial && source !== code) setPending(code);
    else load(code);
  }
  function submitProgram() {
    if (busy || !problem) return;
    void execute(source, size, "submit");
    requestAnimationFrame(() => {
      const heading = editor.current?.querySelector(".submission-title");
      if (heading && heading.getBoundingClientRect().bottom + 140 > innerHeight)
        heading.scrollIntoView({ block: "center" });
    });
  }
  function run() {
    void execute(source, size, "run");
  }
  const Surface = problem ? "main" : "section";
  return (
    <Surface className={problem ? "workspace" : "lab-free"}>
      {problem && (
        <div className="row between crumb">
          <a className="row" href={paths.home}>
            <ArrowLeft />
            {t("学习路径", "Learning path")}
            <ChevronRight />
            <span>
              {t(`第 ${unit} 章`, `Chapter ${unit}`)} ·{" "}
              {chapter(problem.chapter)}
            </span>
          </a>
          <div className="row">
            {position > 0 && (
              <a
                className="row"
                href={detailPath("problem", problems[position - 1].id)}
              >
                <ChevronLeft />
                {t("上一题", "Previous")}
              </a>
            )}
            {position < problems.length - 1 && (
              <a
                className="row"
                href={detailPath("problem", problems[position + 1].id)}
              >
                {t("下一题", "Next")}
                <ChevronRight />
              </a>
            )}
          </div>
        </div>
      )}
      <button className="link jump" onClick={showEditor}>
        <FileCode2 />
        {t("跳至编辑器", "Go to editor")}
      </button>
      <div className={problem ? "work-grid" : "lab-grid"}>
        {problem ? (
          <Task problem={problem} replace={replace} />
        ) : (
          <Lab
            drafts={lab?.drafts}
            width={width}
            setWidth={(n) => {
              stop();
              setWidth(n);
              clear();
            }}
            replace={replace}
          />
        )}
        <div className="coding" ref={editor}>
          <section className="panel editor">
            <div className="row editor-bar">
              <FileCode2 />
              <strong>Python</strong>
              <span>· QuantumCircuit</span>
              <button
                className="icon"
                aria-label={reset}
                title={reset}
                onClick={() => replace(initial)}
              >
                <RotateCcw />
              </button>
              <button
                className="icon"
                aria-label={exportLabel}
                title={exportLabel}
                onClick={() => download(source, id)}
              >
                <Download />
              </button>
            </div>
            <Editor
              fontSize={fontSize}
              wrap={wrap}
              ref={codeEditor}
              source={source}
              onChange={setSource}
              run={run}
              submit={problem ? submitProgram : undefined}
            />
            <div className="row action-bar">
              {problem && (
                <select
                  disabled={!!busy}
                  aria-label={t("运行用例", "Run case")}
                  value={index}
                  onChange={(e) => {
                    setIndex(Number(e.target.value));
                    clear();
                  }}
                >
                  {problem.cases.map((c, i) => (
                    <option key={i} value={i}>
                      #{i + 1} · n={c.width} · {c.name}
                    </option>
                  ))}
                </select>
              )}
              {busy ? (
                <>
                  <span className="row">
                    <LoaderCircle className="spin" />
                    {busy === "loading"
                      ? t("加载 Python", "Loading Python")
                      : t("执行中", "Running")}
                  </span>
                  <button className="secondary" onClick={stop}>
                    <Square />
                    {t("停止", "Stop")}
                  </button>
                </>
              ) : (
                <>
                  <button
                    className={problem ? "secondary" : "primary"}
                    onClick={run}
                    aria-keyshortcuts="Control+Enter Meta+Enter"
                    title="Ctrl / ⌘ + Enter"
                  >
                    <Play />
                    {t("运行", "Run")}
                  </button>
                  {problem && (
                    <button
                      className="primary"
                      onClick={submitProgram}
                      aria-keyshortcuts="Control+Shift+Enter Meta+Shift+Enter"
                      title="Ctrl / ⌘ + Shift + Enter"
                    >
                      <Send />
                      {t("提交", "Submit")}
                    </button>
                  )}
                </>
              )}
            </div>
          </section>
          <Result
            problem={problem}
            goToLine={(line) => codeEditor.current?.goToLine(line)}
            report={report}
            example={example}
            submission={submission}
            stale={
              submission
                ? submission.source !== source
                : !!report && report.source !== source
            }
          />
        </div>
      </div>
      {pending !== undefined && (
        <Dialog
          title={t("替换当前代码？", "Replace current code?")}
          close={() => setPending(undefined)}
        >
          <p>
            {t("这会覆盖当前草稿。", "This will overwrite the current draft.")}
          </p>
          <div className="row">
            <button className="secondary" onClick={() => setPending(undefined)}>
              {t("取消", "Cancel")}
            </button>
            <button
              className="primary"
              onClick={() => {
                load(pending);
              }}
            >
              {t("替换", "Replace")}
            </button>
          </div>
        </Dialog>
      )}
    </Surface>
  );
}
