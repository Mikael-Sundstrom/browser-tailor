import { editor, Uri } from "monaco-editor/editor/editor.api.js";
import "monaco-editor/editor/common/services/treeViewsDndService.js";
import "monaco-editor/editor/contrib/bracketMatching/browser/bracketMatching.js";
import "monaco-editor/editor/contrib/codelens/browser/codeLensCache.js";
import "monaco-editor/editor/contrib/find/browser/findController.js";
import "monaco-editor/editor/contrib/format/browser/formatActions.js";
import "monaco-editor/editor/contrib/hover/browser/hoverContribution.js";
import "monaco-editor/editor/contrib/snippet/browser/snippetController2.js";
import "monaco-editor/editor/contrib/suggest/browser/suggestController.js";
import "monaco-editor/languages/definitions/css/register.js";
import "monaco-editor/languages/definitions/javascript/register.js";
import "monaco-editor/languages/features/css/register.js";
import "monaco-editor/languages/features/typescript/register.js";

const languageWorkers = {
  css: "css.worker.js",
  javascript: "typescript.worker.js",
  typescript: "typescript.worker.js"
};

globalThis.MonacoEnvironment = {
  getWorker(_module, label) {
    const file = languageWorkers[label] ?? "editor.worker.js";
    return new Worker(new URL(file, import.meta.url), { type: "module", name: label });
  }
};

const darkScheme = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  editor.setTheme(darkScheme.matches ? "vs-dark" : "vs");
}
applyTheme();
darkScheme.addEventListener("change", applyTheme);

export function createCodeEditor(container, language, label, onChange) {
  const instance = editor.create(container, {
    model: null,
    ariaLabel: label,
    automaticLayout: true,
    fontSize: 12,
    minimap: { enabled: false },
    padding: { top: 8, bottom: 8 },
    readOnly: true,
    scrollBeyondLastLine: false,
    tabSize: 2,
    wordWrap: "on"
  });
  instance.onDidChangeModelContent(() => onChange(instance.getValue()));

  let currentHost;
  let model;
  let readOnly = true;
  return {
    update(value, disabled, hostname) {
      if (readOnly !== disabled) {
        readOnly = disabled;
        instance.updateOptions({ readOnly });
      }
      if (!model || hostname !== currentHost) {
        currentHost = hostname;
        const extension = language === "javascript" ? "js" : "css";
        const uri = Uri.from({ scheme: "inmemory", authority: "onlinecores", path: "/" + (hostname || "draft") + "/custom." + extension });
        const previous = model;
        model = editor.createModel(value, language, uri);
        instance.setModel(model);
        previous?.dispose();
      } else if (model.getValue() !== value) {
        model.setValue(value);
      }
    },
    async format() {
      await instance.getAction("editor.action.formatDocument")?.run();
    },
    focus() {
      instance.focus();
    },
    dispose() {
      instance.dispose();
      model?.dispose();
    }
  };
}

