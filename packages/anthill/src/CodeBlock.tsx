"use client";

import clsx from "clsx";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { refractor } from "refractor";
import css from "refractor/css";
import javascript from "refractor/javascript";
import json from "refractor/json";
import markdown from "refractor/markdown";
import markup from "refractor/markup";
import tsx from "refractor/tsx";
import typescript from "refractor/typescript";
import "./CodeBlock.css";
import { CopyToClipboardAction } from "./CopyToClipboardAction.js";
import type { StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

refractor.register(css);
refractor.register(javascript);
refractor.register(json);
refractor.register(markdown);
refractor.register(markup);
refractor.register(tsx);
refractor.register(typescript);

type Props = {
  children: string;
  id?: string;
  language: string;
  seamless?: boolean;
};

export const CodeBlock = ({ children, id, language, seamless }: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      spacing: (value) => (seamless ? value : value + 1),
    }),
    [seamless],
  );

  const { StyleContextProvider, styleContextClassName } = useStyleContext(styleContextConfig);

  const [code, setCode] = useState<ReactNode>(children);

  useEffect(
    () =>
      setCode(
        toJsxRuntime(refractor.highlight(children, refractor.registered(language) ? language : "plaintext"), {
          Fragment,
          jsx,
          jsxs,
        }),
      ),
    [children, language],
  );

  return (
    <div
      className={clsx(
        styleContextClassName,
        "relative",
        !seamless &&
          "overflow-hidden rounded-(--context-border-radius) border border-(--context-border-color) bg-(--context-background)",
      )}
      id={id}
    >
      <StyleContextProvider>
        <div
          className={clsx("absolute", seamless ? "top-0 right-0" : "top-(--context-spacing) right-(--context-spacing)")}
        >
          <CopyToClipboardAction text={children} />
        </div>
        <pre
          className={clsx(
            "max-h-[calc(20lh+var(--context-spacing)*2)] overflow-auto whitespace-pre-wrap [font:var(--font-small-monospace)] [tab-size:2]",
            seamless ? "p-0" : "p-(--context-spacing)",
          )}
        >
          {code}
        </pre>
      </StyleContextProvider>
    </div>
  );
};
