"use client";

import clsx from "clsx";
import { type JSX, type ReactNode, useMemo } from "react";
import type { HeadingLevel, StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  actions?: ReactNode;
  children: ReactNode;
  description?: ReactNode;
  headingLevel?: HeadingLevel;
  id?: string;
  tagName?: keyof JSX.IntrinsicElements;
};

export const Header = ({ actions, children, description, headingLevel, id, tagName: Tag = "header" }: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => headingLevel ?? value,
      spacing: (value) => clampRange(value, 5, 6),
    }),
    [headingLevel],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(styleContextConfig);

  return (
    <Tag
      className={clsx(
        styleContextClassName,
        "grid auto-rows-[minmax(0,max-content)] grid-cols-[1fr_auto] justify-between gap-(--context-spacing)",
      )}
      id={id}
    >
      <StyleContextProvider>
        <div className="col-[1/auto]">{children}</div>
        {actions ? <div className="col-[2/-1] self-center">{actions}</div> : null}
        {description ? <div className="col-[1/-1]">{description}</div> : null}
      </StyleContextProvider>
    </Tag>
  );
};
