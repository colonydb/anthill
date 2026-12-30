import { CircleCheck as iconNode } from "lucide";
import { LucideSymbol } from "../utils/LucideSymbol.js";

type Props = {
  id?: string;
};

export const Tick = ({ id }: Props) => <LucideSymbol iconNode={iconNode} id={id} />;
