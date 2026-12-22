import { useEffect, useMemo, useRef, useState } from "react";
import { formatCode } from "@/lib/formatCode";
import { highlight, type CodeLang } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import styles from "./Code.module.css";

interface CodeProps {
  code: string;
  lang: CodeLang;
  className?: string;
}
/** A code block that reformats its code to fit the available width. */
export const Code = ({ code, lang, className }: CodeProps) => {
  const ref = useRef<HTMLPreElement>(null);
  const source = code.trimEnd();
  const columns = useColumns(ref);
  const fittedCode = useFittedCode(source, lang, columns);
  const html = useMemo(() => highlight(fittedCode, lang), [fittedCode, lang]);

  return (
    <pre ref={ref} className={cn(styles.code, className)}>
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
};

/** How many characters fit in one line, or null before it's measured. */
function useColumns(ref: React.RefObject<HTMLElement | null>) {
  const [columns, setColumns] = useState<number | null>(null);

  useEffect(() => {
    const $el = ref.current;
    if ($el == null) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width > 0) {
        setColumns(Math.floor(width / getCharacterWidth($el)));
      }
    });

    observer.observe($el);
    return () => observer.disconnect();
  }, [ref]);

  return columns;
}

function getCharacterWidth($el: HTMLElement) {
  const context = document.createElement("canvas").getContext("2d")!;
  const { fontSize, fontFamily } = getComputedStyle($el);
  context.font = `${fontSize} ${fontFamily}`;

  // Averaged over many characters, because browsers may round a single one.
  return context.measureText("0".repeat(100)).width / 100;
}

function useFittedCode(source: string, lang: CodeLang, columns: number | null) {
  const [formatted, setFormatted] = useState(source);
  const longestLine = useMemo(
    () => Math.max(...source.split("\n").map((line) => line.length)),
    [source],
  );
  const fits = columns == null || longestLine <= columns;

  useEffect(() => {
    if (fits) {
      return;
    }

    let isStale = false;
    formatCode(source, lang, columns).then(
      (result) => {
        if (!isStale) {
          setFormatted(result);
        }
      },
      // Long lines still wrap with CSS.
      (error) => console.error("Failed to format code", error),
    );

    return () => {
      isStale = true;
    };
  }, [source, lang, columns, fits]);

  return fits ? source : formatted;
}
