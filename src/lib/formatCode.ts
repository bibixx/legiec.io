import type { CodeLang } from "./highlight";

// Prettier can't format shell scripts; those wrap with CSS only.
const PARSERS: Partial<Record<CodeLang, string>> = {
  css: "css",
  scss: "scss",
  html: "html",
};

/** Wraps code to `printWidth` columns. Loads Prettier on first use. */
export async function formatCode(
  code: string,
  lang: CodeLang,
  printWidth: number,
) {
  const parser = PARSERS[lang];
  if (parser == null) {
    return code;
  }

  const [{ format }, plugin] = await Promise.all([
    import("prettier/standalone"),
    lang === "html"
      ? import("prettier/plugins/html")
      : import("prettier/plugins/postcss"),
  ]);

  const formatted = await format(code, {
    parser,
    printWidth,
    plugins: [plugin],
  });

  return lang === "html"
    ? formatted.trimEnd()
    : wrapLongLines(formatted.trimEnd(), printWidth);
}

/**
 * Prettier leaves comments and some values, such as `grid-template-columns`, in
 * one line, however long.
 */
function wrapLongLines(css: string, printWidth: number) {
  return css
    .split("\n")
    .flatMap((line) =>
      line.length <= printWidth ? line : wrapLine(line, printWidth),
    )
    .join("\n");
}

function wrapLine(line: string, printWidth: number) {
  const text = line.trimStart();
  const indent = " ".repeat(line.length - text.length);
  const isComment = text.startsWith("/*");

  const words = isComment
    ? // Keeps "1 / 4" and the closing "*/" in one piece.
      text.split(/(?<!\/) (?!\/|\*\/)/)
    : // Keeps strings and function arguments in one piece.
      (text.match(/(?:"[^"]*"|\([^)]*\)|[^\s"(])+/g) ?? [text]);
  const nextIndent = indent + (isComment ? "   " : "  ");

  const lines = [indent + words[0]];
  for (const word of words.slice(1)) {
    const longerLine = `${lines.at(-1)} ${word}`;
    if (longerLine.length <= printWidth) {
      lines[lines.length - 1] = longerLine;
    } else {
      lines.push(nextIndent + word);
    }
  }

  return lines;
}
