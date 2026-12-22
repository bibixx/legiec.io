import { useState } from "react";
import type { CodeLang } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { Code } from "./Code";
import styles from "./Demo.module.css";

type DemoTab = Exclude<CodeLang, "bash">;

const FILE_NAMES: Record<DemoTab, string> = {
  css: "style.css",
  scss: "style.scss",
  html: "index.html",
};

interface DemoProps {
  /** Contents of the post's `demos` directory, by path. */
  files: Record<string, string>;
  /** Name of a directory in `demos`. */
  name: string;
  /** Files to show next to the result. */
  tabs?: DemoTab[];
  background?: string;
  height?: number;
}
export const Demo = ({
  files,
  name,
  tabs = [],
  background = "#fff",
  height,
}: DemoProps) => {
  const [currentTab, setCurrentTab] = useState(tabs[0]);
  const read = (fileName: string) => files[`./demos/${name}/${fileName}`];

  return (
    <div className={styles.demo}>
      <div className={cn(styles.layout, tabs.length === 0 && styles.noCode)}>
        {tabs.length > 0 && (
          <div className={styles.source}>
            <div className={styles.tabs}>
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={tab === currentTab}
                  onClick={() => setCurrentTab(tab)}
                  className={styles.tab}
                >
                  {tab}
                </button>
              ))}
            </div>
            <Code
              key={currentTab}
              lang={currentTab}
              code={read(FILE_NAMES[currentTab])}
            />
          </div>
        )}
        <iframe
          title={`Result of the “${name}” example`}
          srcDoc={getDocument(read)}
          // No scripts, and no access to this page.
          sandbox="allow-popups allow-popups-to-escape-sandbox"
          loading="lazy"
          className={styles.result}
          style={{ background, height }}
        />
      </div>
    </div>
  );
};

/** Browsers support nesting, so SCSS that uses nothing else works as it is. */
function getDocument(read: (fileName: string) => string | undefined) {
  const css = [
    read(FILE_NAMES.css) ?? read(FILE_NAMES.scss),
    // Styles that make the example pretty, not shown to the reader.
    read("extra.css"),
  ].join("\n");

  return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><style>${css}</style>${read(FILE_NAMES.html)}</html>`;
}
