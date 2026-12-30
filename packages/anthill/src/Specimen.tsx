"use client";

import clsx from "clsx";
import { type ReactNode, useMemo } from "react";
import { Block } from "./Block.js";
import type { StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  center?: boolean;
  children: ReactNode;
  id?: string;
  seamless?: boolean;
} & (
  | {
      resetStyleContext: true;
    }
  | {
      resetStyleContext?: false;
    }
);

export const Specimen = ({ center, children, id, resetStyleContext = false, seamless = false }: Props) => {
  const containerStyleContextConfig = useMemo<StyleContextConfig | undefined>(
    () =>
      resetStyleContext
        ? {
            container: 0,
            headingLevel: 1,
            spacing: 0,
          }
        : seamless
          ? undefined
          : {
              spacing: (value) => value + 1,
            },
    [resetStyleContext, seamless],
  );

  const contentStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      container: (value) => (seamless ? value : value + 1),
      headingLevel: (value) => (seamless ? value : value + 1),
    }),
    [seamless],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(containerStyleContextConfig);

  return (
    <div
      className={clsx(
        styleContextClassName,
        "grid grid-cols-[minmax(0,auto)] grid-rows-[minmax(0,max-content)]",
        center ? "place-content-center" : "place-content-stretch",
        seamless
          ? "p-0"
          : "rounded-(--context-border-radius) border border-(--context-border-color) bg-(--context-background) p-(--context-spacing)",
      )}
      id={id}
    >
      <StyleContextProvider>
        <Block {...contentStyleContextConfig}>{children}</Block>
      </StyleContextProvider>
    </div>
  );
};
