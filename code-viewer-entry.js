import { format } from "prettier/standalone";
import babel from "prettier/plugins/babel";
import estree from "prettier/plugins/estree";
import postcss from "prettier/plugins/postcss";
import Prism from "prismjs";

Prism.manual = true;

const colorKinds = new Map([
  ["comment", "comment"], ["string", "string"], ["regex", "string"],
  ["number", "number"], ["boolean", "literal"], ["keyword", "literal"],
  ["atrule", "literal"], ["important", "literal"], ["property", "key"],
  ["function", "key"], ["selector", "key"]
]);

export function formatCode(source, formatName) {
  return format(source, formatName === "CSS"
    ? { parser: "css", plugins: [postcss] }
    : { parser: "babel", plugins: [babel, estree] });
}

export function colorCode(source, formatName, addColor) {
  const language = formatName === "CSS" ? "css" : "javascript";
  let offset = 0;

  function visit(tokens, inheritedColor) {
    for (const token of tokens) {
      if (typeof token === "string") {
        if (inheritedColor && token.length && !addColor(offset, token.length, inheritedColor)) return false;
        offset += token.length;
      } else {
        const color = colorKinds.get(token.type);
        if (Array.isArray(token.content)) {
          if (!visit(token.content, color)) return false;
        } else {
          const length = token.content.length;
          if (color && length && !addColor(offset, length, color)) return false;
          offset += length;
        }
      }
    }
    return true;
  }

  visit(Prism.tokenize(source, Prism.languages[language]));
}
