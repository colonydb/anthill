"use client";

import type { ContextType, ReactNode } from "react";
import type { StyleContext } from "./StyleContext.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  render: (context: ContextType<typeof StyleContext>) => ReactNode;
};

const DEBUG = false;

export const StyleContextDebug = ({ render }: Props) => {
  const { styleContext } = useStyleContext();
  return DEBUG ? (
    <span className="text-[color:light-dark(var(--color-teal-s1),var(--color-teal-t1))] opacity-25">
      {render(styleContext)}
    </span>
  ) : null;
};
