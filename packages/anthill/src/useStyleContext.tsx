import clsx from "clsx";
import { type ReactNode, useContext, useMemo } from "react";
import type { Hue, StyleContextConfig } from "./index.js";
import { StyleContext } from "./StyleContext.js";
import { clampRange } from "./utils/clampRange.js";

export const useStyleContext = ({
  background,
  color,
  container,
  headingLevel,
  muted,
  spacing,
}: StyleContextConfig = {}) => {
  const inheritedStyleContext = useContext(StyleContext);

  const styleContext = useMemo(
    () => ({
      background: background ?? inheritedStyleContext.background,
      color: color ?? inheritedStyleContext.color,
      container: clampRange(
        typeof container === "function"
          ? container(inheritedStyleContext.container)
          : (container ?? inheritedStyleContext.container),
        0,
        4,
      ),
      headingLevel: clampRange(
        typeof headingLevel === "function"
          ? headingLevel(inheritedStyleContext.headingLevel)
          : (headingLevel ?? inheritedStyleContext.headingLevel),
        1,
        6,
      ),
      muted: muted ?? inheritedStyleContext.muted,
      spacing: clampRange(
        typeof spacing === "function"
          ? spacing(inheritedStyleContext.spacing)
          : (spacing ?? inheritedStyleContext.spacing),
        0,
        6,
      ),
    }),
    [background, color, container, headingLevel, inheritedStyleContext, muted, spacing],
  );

  const styleContextClassName = useMemo(
    () =>
      clsx(
        "context",
        CLASS_NAMES.background[styleContext.background],
        CLASS_NAMES.color[styleContext.color],
        styleContext.muted ? "context-muted" : "context-unmuted",
        CLASS_NAMES.container[styleContext.container],
        CLASS_NAMES.spacing[styleContext.spacing],
        CLASS_NAMES.headingLevel[styleContext.headingLevel - 1],
      ),
    [styleContext],
  );

  const StyleContextProvider = useMemo(
    () =>
      ({ children }: { children: ReactNode }) => (
        <StyleContext.Provider value={styleContext}>{children}</StyleContext.Provider>
      ),
    [styleContext],
  );

  const result = useMemo(
    () => ({
      styleContext,
      styleContextClassName,
      StyleContextProvider,
    }),
    [styleContext, styleContextClassName, StyleContextProvider],
  );

  return result;
};

// Class names must be written out in full so that Tailwind can find them.
const CLASS_NAMES = {
  background: {
    blue: "context-background-blue",
    cyan: "context-background-cyan",
    gray: "context-background-gray",
    green: "context-background-green",
    lime: "context-background-lime",
    magenta: "context-background-magenta",
    orange: "context-background-orange",
    red: "context-background-red",
    teal: "context-background-teal",
    violet: "context-background-violet",
    yellow: "context-background-yellow",
  } satisfies Record<Hue, string>,
  color: {
    blue: "context-color-blue",
    cyan: "context-color-cyan",
    default: "context-color-default",
    gray: "context-color-gray",
    green: "context-color-green",
    lime: "context-color-lime",
    magenta: "context-color-magenta",
    orange: "context-color-orange",
    red: "context-color-red",
    teal: "context-color-teal",
    violet: "context-color-violet",
    yellow: "context-color-yellow",
  } satisfies Record<Hue | "default", string>,
  container: [
    "context-container-0",
    "context-container-1",
    "context-container-2",
    "context-container-3",
    "context-container-4",
  ],
  spacing: [
    "context-spacing-0",
    "context-spacing-1",
    "context-spacing-2",
    "context-spacing-3",
    "context-spacing-4",
    "context-spacing-5",
    "context-spacing-6",
  ],
  headingLevel: [
    "context-heading-level-1",
    "context-heading-level-2",
    "context-heading-level-3",
    "context-heading-level-4",
    "context-heading-level-5",
    "context-heading-level-6",
  ],
} as const;
