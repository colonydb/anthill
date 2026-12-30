import { RefreshCw as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Processing = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
