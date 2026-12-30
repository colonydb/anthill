import { CirclePlus as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Add = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
