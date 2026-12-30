"use client";

import type { BaseFont, IconSymbol } from "./index.js";

type Props = {
  fontSize?: BaseFont;
  id?: string;
  symbol: IconSymbol;
  title?: string;
};

export const Icon = ({ fontSize, id, symbol, title }: Props) => (
  <svg
    aria-hidden={title ? "false" : "true"}
    className="inline-block size-[1lh] max-w-none align-bottom"
    fill="transparent"
    id={id}
    role="img"
    style={{
      font: fontSize ? `var(--font-${fontSize})` : undefined,
    }}
  >
    <title>{title}</title>
    <use href={`#icon-${symbol}`} />
  </svg>
);
