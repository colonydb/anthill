"use client";

import clsx from "clsx";
import { type JSX, type ReactNode, useMemo } from "react";
import { Block } from "./Block.js";
import type { HeadingLevel, StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  children: ReactNode;
  footer?: ReactNode;
  header?: ReactNode;
  headingLevel?: HeadingLevel;
  icon?: ReactNode;
  id?: string;
  tagName?: keyof JSX.IntrinsicElements;
};

export const Card = ({
  children,
  footer,
  header,
  headingLevel,
  icon,
  id,
  tagName: Tag = header ? "article" : "div",
}: Props) => {
  const containerStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => headingLevel ?? value,
      spacing: (value) => clampRange(value + 1, 2, 6),
    }),
    [headingLevel],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(containerStyleContextConfig);

  const contentStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => value + 1,
      container: (value) => value + 1,
    }),
    [],
  );

  return (
    <Tag
      className={clsx(
        styleContextClassName,
        "relative grid auto-cols-[minmax(0,auto)] auto-rows-[minmax(0,max-content)] [--icon-size:calc(var(--config-title-line-height)*1.5)]",
        icon && "mt-[calc(var(--icon-size)/2)]",
      )}
      id={id}
    >
      <StyleContextProvider>
        {icon ? (
          <div className="absolute top-[calc(var(--icon-size)/-2)] left-[calc(50%-var(--icon-size)/2)] grid size-(--icon-size) place-content-center rounded-full bg-yellow-00 text-black outline-2 outline-(--context-border-color) [font:var(--font-title)]">
            {icon}
          </div>
        ) : null}
        <div
          className={clsx(
            "grid auto-cols-[minmax(0,auto)] auto-rows-[minmax(0,max-content)] overflow-hidden rounded-(--context-border-radius) border border-(--context-border-color) bg-(--context-background)",
            icon && "pt-[calc(var(--icon-size)/4)]",
          )}
        >
          {header ? (
            <div className={clsx("p-(--context-spacing)", !icon && "border-b border-(--context-border-color)")}>
              {header}
            </div>
          ) : null}
          <Block {...contentStyleContextConfig}>{children}</Block>
          {footer ? (
            <div className="border-t border-(--context-border-color) p-(--context-spacing)">{footer}</div>
          ) : null}
        </div>
      </StyleContextProvider>
    </Tag>
  );
};
