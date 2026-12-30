import { TriangleExclamationPoint as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Warning = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
