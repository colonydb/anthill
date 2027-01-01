"use client";

import clsx from "clsx";
import { type JSX, type ReactNode, useMemo } from "react";
import type { StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  allowBreaks?: boolean;
  children: ReactNode;
  columns: number | string;
  id?: string;
  spacingLevel?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  tagName?: keyof JSX.IntrinsicElements;
};

export const MultiColumnStack = ({
  allowBreaks = false,
  children,
  columns,
  id,
  spacingLevel,
  tagName: Tag = "div",
}: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      spacing: (value) => spacingLevel ?? value + 1,
    }),
    [spacingLevel],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(styleContextConfig);

  return (
    <Tag
      className={clsx(
        styleContextClassName,
        "block gap-x-[calc(var(--context-spacing)*2)] [column-rule:1px_solid_light-dark(var(--color-gray-t3),var(--color-gray-s5))] [widows:3] [&>*+*]:mt-(--context-spacing)",
        !allowBreaks && "*:break-inside-avoid",
      )}
      id={id}
      style={{
        columns: columns,
      }}
    >
      <StyleContextProvider>{children}</StyleContextProvider>
    </Tag>
  );
};
