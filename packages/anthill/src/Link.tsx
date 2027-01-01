"use client";

import { type ReactNode, useContext } from "react";
import { FrameworkContext } from "./FrameworkContext.js";

type Props = {
  children: ReactNode;
  external?: boolean;
  href: string;
  icon?: ReactNode;
};

export const Link = ({ children, external = false, href, icon }: Props) => {
  const { Link: FrameworkLink } = useContext(FrameworkContext);
  return (
    <FrameworkLink
      className="focus-ring cursor-pointer rounded-[2px] underline decoration-accent hover:text-accent hover:decoration-transparent focus-visible:no-underline"
      href={href}
      target={external ? "_blank" : undefined}
    >
      {icon ? <span>{icon}</span> : null}
      <span>{children}</span>
    </FrameworkLink>
  );
};
