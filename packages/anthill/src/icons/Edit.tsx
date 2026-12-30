import { Pencil as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Edit = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
