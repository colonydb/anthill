import type { IconNode } from "lucide";
import { createElement } from "react";

type Props = {
  iconNode: IconNode;
  id?: string;
};

export const LucideSymbol = ({ iconNode, id }: Props) => (
  <symbol
    fill="none"
    id={id}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    {iconNode.map(([tag, attrs]) => createElement(tag, { key: JSON.stringify([tag, attrs]), ...attrs }))}
  </symbol>
);
