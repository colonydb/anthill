import { Ellipsis as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Kebab = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
