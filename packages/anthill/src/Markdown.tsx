"use client";

import clsx from "clsx";
import { useMemo } from "react";
import ReactMarkdown, { type ExtraProps } from "react-markdown";
import { CodeBlock } from "./CodeBlock.js";
import { Heading } from "./Heading.js";
import type { HeadingLevel, StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  children: string;
  headingLevel?: HeadingLevel;
};

export const Markdown = ({ children, headingLevel }: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => headingLevel ?? value + 1,
    }),
    [headingLevel],
  );

  const { styleContext, styleContextClassName, StyleContextProvider } = useStyleContext(styleContextConfig);

  return (
    <div
      className={clsx(
        styleContextClassName,
        "[font:var(--font-regular)] [&>*+*]:mt-[1rlh] [&>*>*+*]:mt-[0.5rlh] [&>*>*>*+*]:mt-[0.25rlh]",
      )}
    >
      <StyleContextProvider>
        <ReactMarkdown
          components={{
            a: ({ children, href, title }) => (
              <a
                className="focus-ring cursor-pointer rounded-[2px] underline decoration-accent/60 decoration-2 hover:text-accent hover:decoration-transparent focus-visible:no-underline"
                href={href}
                title={title}
              >
                {children}
              </a>
            ),
            b: ({ children }) => <b className="font-bold">{children}</b>,
            code: ({ children }) => (
              <code className="rounded-[0.25rlh] bg-[color:light-dark(var(--color-gray-t6),var(--color-gray-s7))] p-[0.5ch] font-mono whitespace-nowrap [tab-size:2]">
                {children}
              </code>
            ),
            em: ({ children }) => <em className="italic">{children}</em>,
            h1: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 0, 1, 6)}>{children}</Heading>,
            h2: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 1, 1, 6)}>{children}</Heading>,
            h3: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 2, 1, 6)}>{children}</Heading>,
            h4: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 3, 1, 6)}>{children}</Heading>,
            h5: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 4, 1, 6)}>{children}</Heading>,
            h6: ({ children }) => <Heading level={clampRange(styleContext.headingLevel + 5, 1, 6)}>{children}</Heading>,
            hr: () => <hr className="border-t border-[color:light-dark(var(--color-gray-t3),var(--color-gray-s5))]" />,
            i: ({ children }) => <i className="italic">{children}</i>,
            li: ({ children }) => <li className="list-item">{children}</li>,
            ol: ({ children, start }) => (
              <ol className="list-decimal pl-[1rlh]" start={start}>
                {children}
              </ol>
            ),
            pre: ({ node }) => {
              const match = /language-(\w+)/.exec(getCodeElement(node)?.properties?.className?.toString() ?? "");
              return <CodeBlock language={match?.at(1) ?? "plaintext"}>{getElementText(node)}</CodeBlock>;
            },
            strong: ({ children }) => <strong className="font-bold">{children}</strong>,
            ul: ({ children }) => <ul className="list-disc pl-[1rlh]">{children}</ul>,
          }}
        >
          {children}
        </ReactMarkdown>
      </StyleContextProvider>
    </div>
  );
};

const getCodeElement = (node: NonNullable<ExtraProps["node"]>["children"][number] | undefined): ExtraProps["node"] =>
  node?.type === "element" ? (node.tagName === "code" ? node : getCodeElement(node.children.at(0))) : undefined;

const getElementText = (node: NonNullable<ExtraProps["node"]>["children"][number] | undefined): string =>
  node ? (node.type === "text" ? node.value : node.type === "element" ? getElementText(node.children.at(0)) : "") : "";
