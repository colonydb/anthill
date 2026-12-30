"use client";

import type { ReactNode } from "react";
import type { Hue } from "./index.js";

type Props = {
  children: ReactNode;
  hue?: Hue;
  id?: string;
};

export const Badge = ({ children, hue, id }: Props) => (
  <span
    className="inline-block rounded-[0.25rlh] bg-accent px-[0.5ch] text-contrast uppercase [corner-shape:squircle] [font:var(--font-tiny)]"
    id={id}
    style={{
      background: hue ? `var(--color-${hue}-00)` : undefined,
    }}
  >
    {children}
  </span>
);
