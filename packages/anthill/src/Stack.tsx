"use client";

import clsx from "clsx";
import { type ComponentProps, useMemo } from "react";
import { Block } from "./Block.js";
import type { HeadingLevel, StyleContextConfig, Width } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  center?: boolean;
  headingLevel?: HeadingLevel;
  indent?: boolean;
  spacingLevel?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  width?: "auto" | Width;
} & Omit<ComponentProps<typeof Block>, "className" | "style">;

const WIDTH_CLASS_NAMES = {
  auto: undefined,
  tiny: "grid-cols-[minmax(0,var(--container-tiny))]",
  small: "grid-cols-[minmax(0,var(--container-small))]",
  medium: "grid-cols-[minmax(0,var(--container-medium))]",
  large: "grid-cols-[minmax(0,var(--container-large))]",
  huge: "grid-cols-[minmax(0,var(--container-huge))]",
} as const;

export const Stack = ({
  center,
  children,
  headingLevel,
  indent = false,
  spacingLevel,
  width = "auto",
  ...blockProps
}: Props) => {
  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => headingLevel ?? value,
      spacing: (value) => (spacingLevel !== undefined ? spacingLevel : value),
    }),
    [headingLevel, spacingLevel],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(styleContextConfig);

  return (
    <Block
      className={clsx(
        styleContextClassName,
        "grid auto-cols-[minmax(0,auto)] auto-rows-[minmax(0,max-content)] gap-y-(--context-spacing)",
        indent && "pl-[1rlh]",
        center && "justify-stretch justify-items-center",
        WIDTH_CLASS_NAMES[width],
      )}
      {...blockProps}
    >
      <StyleContextProvider>{children}</StyleContextProvider>
    </Block>
  );
};
