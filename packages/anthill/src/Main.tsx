"use client";

import { type JSX, type ReactNode, useMemo } from "react";
import { Block } from "./Block.js";
import type { StyleContextConfig } from "./index.js";

type Props = {
  children: ReactNode;
  header: ReactNode;
  tagName?: keyof JSX.IntrinsicElements;
};

export const Main = ({ children, header, tagName: Tag = "main" }: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => value + 1,
      spacing: (value) => value + 1,
    }),
    [],
  );

  return (
    <Tag className="grid auto-rows-[minmax(0,max-content)] gap-(--context-spacing) type-body">
      <div>{header}</div>
      <Block {...styleContextConfig}>{children}</Block>
    </Tag>
  );
};
