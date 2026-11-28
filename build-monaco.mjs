import { copyFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: {
    monaco: "monaco-entry.js",
    "editor.worker": "monaco-editor/editor/editor.worker.js",
    "css.worker": "monaco-editor/language/css/css.worker.js",
    "typescript.worker": "monaco-editor/language/typescript/ts.worker.js"
  },
  outdir: "monaco",
  bundle: true,
  minify: true,
  format: "esm",
  target: "edge120",
  loader: { ".ttf": "file" },
  assetNames: "[name]",
  legalComments: "eof"
});

for (const notice of ["LICENSE", "ThirdPartyNotices.txt"]) {
  await copyFile("node_modules/monaco-editor/" + notice, "monaco/" + notice);
}

