import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  type CompletionContext,
} from "@codemirror/autocomplete";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import {
  bracketMatching,
  HighlightStyle,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { Compartment, EditorState, Transaction } from "@codemirror/state";
import {
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { gates, limits } from "../quantum/gates";
import "./editor.css";

function complete(context: CompletionContext) {
  const token = context.matchBefore(/qc\.\w*/);
  if (!token) return null;
  return {
    from: token.from + 3,
    options: Object.entries(gates).map(([label, [angles, count]]) => ({
      label,
      type: "method",
      detail:
        "(" +
        [
          ...["θ", "φ", "λ"].slice(0, angles),
          ...["q0", "q1", "q2"].slice(0, count),
        ].join(", ") +
        ")",
    })),
  };
}

const colors = HighlightStyle.define([
  { tag: tags.keyword, color: "var(--kw)" },
  { tag: [tags.number, tags.bool, tags.string], color: "var(--num)" },
  {
    tag: [tags.function(tags.variableName), tags.propertyName, tags.className],
    color: "var(--fn)",
  },
  { tag: tags.comment, color: "var(--muted)", fontStyle: "italic" },
  { tag: tags.operator, color: "var(--red)" },
]);

export interface EditorHandle {
  goToLine(line: number): void;
}
interface Props {
  fontSize?: number;
  wrap?: boolean;
  ref?: Ref<EditorHandle>;
  source: string;
  onChange: (s: string) => void;
  run: () => void;
  submit?: () => void;
}
export function Editor({
  fontSize = 15,
  wrap = false,
  ref,
  source,
  onChange,
  run,
  submit,
}: Props) {
  const wrapping = useRef(new Compartment());
  const parent = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  useImperativeHandle(
    ref,
    () => ({
      goToLine(number) {
        const editor = view.current;
        if (
          !editor ||
          !Number.isInteger(number) ||
          number < 1 ||
          number > editor.state.doc.lines
        )
          return;
        const { from, to } = editor.state.doc.line(number);
        editor.dispatch({
          selection: { anchor: from, head: to },
          effects: EditorView.scrollIntoView(from, { y: "center" }),
        });
        editor.focus();
      },
    }),
    [],
  );
  const callbacks = useRef({ onChange, run, submit });
  useEffect(() => {
    callbacks.current = { onChange, run, submit };
  }, [onChange, run, submit]);
  useEffect(() => {
    const editor = new EditorView({
      parent: parent.current!,
      extensions: [
        EditorView.contentAttributes.of({
          "aria-label": "Python",
          spellcheck: "false",
        }),
        wrapping.current.of([]),
        lineNumbers(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        history(),
        bracketMatching(),
        closeBrackets(),
        python(),
        indentUnit.of("    "),
        EditorState.tabSize.of(4),
        syntaxHighlighting(colors),
        autocompletion({ override: [complete] }),
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              callbacks.current.run();
              return true;
            },
          },
          {
            key: "Mod-Shift-Enter",
            run: () => {
              const submit = callbacks.current.submit;
              if (!submit) return false;
              submit();
              return true;
            },
          },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorState.changeFilter.of(
          (tr) => tr.newDoc.length <= limits.characters,
        ),
        EditorView.updateListener.of((update) => {
          if (
            update.docChanged &&
            update.transactions.some((tr) => !tr.annotation(Transaction.remote))
          )
            callbacks.current.onChange(update.state.doc.toString());
        }),
      ],
    });
    view.current = editor;
    return () => {
      editor.destroy();
      view.current = null;
    };
  }, []);
  useEffect(() => {
    const editor = view.current;
    if (editor && editor.state.doc.toString() !== source) {
      editor.dispatch({
        changes: { from: 0, to: editor.state.doc.length, insert: source },
        annotations: [
          Transaction.remote.of(true),
          Transaction.addToHistory.of(false),
        ],
      });
    }
  }, [source]);
  useEffect(() => {
    view.current?.dispatch({
      effects: wrapping.current.reconfigure(
        wrap ? EditorView.lineWrapping : [],
      ),
    });
  }, [wrap]);
  return <div className="python" style={{ fontSize }} ref={parent} />;
}
