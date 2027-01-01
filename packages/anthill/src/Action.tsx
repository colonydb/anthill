"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";
import type { MouseEvent, ReactNode, Ref } from "react";
import type { BaseFont, Hue } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  color?: Hue;
  disabled?: boolean;
  fontSize?: BaseFont;
  icon: ReactNode;
  id?: string;
  muted?: boolean;
  padded?: boolean;
} & (
  | {
      children: ReactNode;
      title?: string;
    }
  | { title: string }
) &
  (
    | {
        external?: boolean;
        href: string;
        ref?: Ref<HTMLAnchorElement>;
      }
    | {
        onClick: (event: MouseEvent<HTMLButtonElement>) => void;
        ref?: Ref<HTMLButtonElement>;
      }
  );

/**
 * Classes shared by every element that looks like an `<Action>`, including
 * Base UI triggers (see `<ActionSet>` and `<Dialog>`).
 */
export const actionClassName = (padded?: boolean) =>
  clsx(
    "focus-ring inline-grid cursor-pointer select-none grid-flow-col auto-cols-max items-center gap-x-[0.5ch] rounded-[2px] align-bottom uppercase [font:var(--font-small)]",
    "hover:not-data-disabled:text-accent",
    "data-disabled:cursor-not-allowed data-disabled:text-[color:light-dark(var(--color-gray-t2),var(--color-gray-s2))]",
    padded && "p-[0.5lh]",
  );

export const ActionContent = ({ children, icon }: { children?: ReactNode; icon: ReactNode }) => (
  <>
    {icon}
    {children ? <span>{children}</span> : null}
  </>
);

export const Action = ({ color, disabled, fontSize, icon, id, muted, padded, title, ...props }: Props) => {
  const { styleContextClassName, StyleContextProvider } = useStyleContext({
    color,
    muted,
  });
  const children = "children" in props ? props.children : undefined;
  const className = clsx(styleContextClassName, actionClassName(padded));
  const style = { font: fontSize ? `var(--font-${fontSize})` : undefined };
  const content = (
    <StyleContextProvider>
      <ActionContent icon={icon}>{children}</ActionContent>
    </StyleContextProvider>
  );
  return "href" in props ? (
    <a
      aria-disabled={disabled ? true : undefined}
      aria-label={children ? undefined : title}
      className={className}
      data-disabled={disabled ? "" : undefined}
      href={disabled ? undefined : props.href}
      id={id}
      ref={props.ref}
      style={style}
      target={props.external ? "_blank" : undefined}
      title={title}
    >
      {content}
    </a>
  ) : (
    <BaseButton
      aria-label={children ? undefined : title}
      className={className}
      disabled={disabled ?? false}
      id={id}
      onClick={props.onClick}
      ref={props.ref}
      style={style}
      title={title}
    >
      {content}
    </BaseButton>
  );
};
