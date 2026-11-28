import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: ["code-viewer-entry.js"],
  outfile: "code-viewer.mjs",
  bundle: true,
  minify: true,
  format: "esm",
  target: "edge120",
  legalComments: "eof"
});

const notices = await Promise.all([
  ["Prettier", "node_modules/prettier/LICENSE"],
  ["Prettier third-party notices", "node_modules/prettier/THIRD-PARTY-NOTICES.md"],
  ["Prism", "node_modules/prismjs/LICENSE"]
].map(async ([name, path]) => name + "\n\n" + (await readFile(path, "utf8")).trim()));
await writeFile("code-viewer.NOTICES.txt", notices.join("\n\n---\n\n") + "\n");
