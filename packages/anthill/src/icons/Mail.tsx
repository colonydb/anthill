import { Mail as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Mail = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
