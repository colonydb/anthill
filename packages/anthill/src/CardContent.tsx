"use client";

import clsx from "clsx";
import type { ReactNode } from "react";
import { Stack } from "./Stack.js";

type Props = {
  children?: ReactNode;
  flush?: boolean;
};

export const CardContent = ({ children, flush }: Props) => (
  <div
    className={clsx(
      "grid max-h-full max-w-full auto-cols-[minmax(0,auto)] auto-rows-[minmax(0,max-content)] overflow-auto",
      flush ? "p-0" : "p-(--context-spacing)",
    )}
  >
    <Stack>{children}</Stack>
  </div>
);
