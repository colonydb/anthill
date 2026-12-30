"use client";

import { Popover } from "@base-ui/react/popover";
import clsx from "clsx";
import { type ReactNode, useMemo } from "react";
import { ActionContent, actionClassName } from "./Action.js";
import { Icon } from "./Icon.js";
import type { BaseFont, Hue, StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  actions: Array<{ content: ReactNode; key: string }>;
  disabled?: boolean;
  fontSize?: BaseFont;
  hue?: Hue;
  icon?: ReactNode;
  id?: string;
  muted?: boolean;
  padded?: boolean;
} & (
  | {
      children: ReactNode;
      title?: string;
    }
  | { title: string }
);

export const ActionSet = ({ actions, disabled, fontSize, hue, icon, id, muted, padded, title, ...props }: Props) => {
  const children = "children" in props ? props.children : undefined;

  const trigger = useStyleContext({ color: hue, muted });

  const popupStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      container: (value) => clampRange(value + 1, 2, 4),
    }),
    [],
  );

  const popup = useStyleContext(popupStyleContextConfig);

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={children ? undefined : title}
        className={clsx(trigger.styleContextClassName, actionClassName(padded))}
        disabled={disabled}
        id={id}
        style={{ font: fontSize ? `var(--font-${fontSize})` : undefined }}
        title={title}
      >
        <trigger.StyleContextProvider>
          <ActionContent icon={icon ?? <Icon symbol="Kebab" />}>{children}</ActionContent>
        </trigger.StyleContextProvider>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="start" side="bottom" sideOffset={4}>
          <Popover.Popup
            className={clsx(
              popup.styleContextClassName,
              "grid origin-(--transform-origin) divide-y divide-(--context-border-color) rounded-(--context-border-radius) border border-(--context-border-color) bg-(--context-background) type-body shadow-lg shadow-black/10 outline-none select-none",
              "transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            )}
          >
            <popup.StyleContextProvider>
              {actions.map(({ key, content }) => (
                <div key={key}>{content}</div>
              ))}
            </popup.StyleContextProvider>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};
