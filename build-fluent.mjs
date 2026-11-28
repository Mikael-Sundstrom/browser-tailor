import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: ["fluent-ui-entry.js"],
  outfile: "fluent-ui.js",
  bundle: true,
  minify: true,
  format: "iife",
  target: "edge120",
  legalComments: "eof",
  banner: { js: "/* Microsoft Fluent UI Web Components. See fluent-ui.NOTICES.txt. */" }
});

const licenses = [
  ["Fluent UI Web Components, Fluent UI Tokens, FAST Element and Focusgroup Polyfill", "@fluentui/tokens/LICENSE"],
  ["SWC Helpers", "@swc/helpers/LICENSE"],
  ["tslib", "tslib/LICENSE.txt"]
];
const notices = await Promise.all(licenses.map(async ([label, file]) =>
  label + "\n\n" + (await readFile("node_modules/" + file, "utf8")).trim()
));
await writeFile("fluent-ui.NOTICES.txt", notices.join("\n\n") + "\n");
