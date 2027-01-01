"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import clsx from "clsx";
import { type ComponentProps, type ReactNode, useCallback, useMemo, useState } from "react";
import { type Action, ActionContent, actionClassName } from "./Action.js";
import type { StyleContextConfig, Width } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";

type Props = {
  dismissible?: boolean;
  render: (closeDialog: () => void) => ReactNode;
  /**
   * Keep the dialog's content mounted (and its state) while it is closed.
   */
  stable?: boolean;
  width?: "auto" | Width;
} & (
  | {
      children: ReactNode;
      title?: string;
    }
  | { title: string }
) &
  Pick<ComponentProps<typeof Action>, "color" | "disabled" | "fontSize" | "icon" | "id" | "muted" | "padded">;

export const Dialog = ({
  color,
  disabled,
  dismissible = false,
  fontSize,
  icon,
  id,
  muted,
  padded,
  render,
  stable = false,
  title,
  width = "auto",
  ...props
}: Props) => {
  const children = "children" in props ? props.children : undefined;

  const [open, setOpen] = useState(false);

  const closeDialog = useCallback(() => setOpen(false), []);

  const trigger = useStyleContext({ color, muted });

  const popupStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      background: "gray",
      color: "default",
      container: () => 0,
      headingLevel: () => 1,
      spacing: () => 0,
    }),
    [],
  );

  const popup = useStyleContext(popupStyleContextConfig);

  return (
    <BaseDialog.Root
      disablePointerDismissal={!dismissible}
      onOpenChange={(nextOpen, eventDetails) => {
        if (!nextOpen && !dismissible && eventDetails.reason === "escape-key") {
          eventDetails.cancel();
          return;
        }
        setOpen(nextOpen);
      }}
      open={open}
    >
      <BaseDialog.Trigger
        aria-label={children ? undefined : title}
        className={clsx(trigger.styleContextClassName, actionClassName(padded))}
        disabled={disabled}
        id={id}
        style={{ font: fontSize ? `var(--font-${fontSize})` : undefined }}
        title={title}
      >
        <trigger.StyleContextProvider>
          <ActionContent icon={icon}>{children}</ActionContent>
        </trigger.StyleContextProvider>
      </BaseDialog.Trigger>
      <BaseDialog.Portal keepMounted={stable}>
        <BaseDialog.Backdrop className="fixed inset-0 bg-gray-s9/80 backdrop-blur-[5px] transition-opacity duration-250 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute" />
        <BaseDialog.Viewport className="fixed inset-0 grid place-items-center-safe overflow-y-auto overscroll-contain px-[1rlh] py-[3rlh]">
          <BaseDialog.Popup
            className={clsx(
              popup.styleContextClassName,
              "grid max-w-full auto-rows-[minmax(0,max-content)] grid-cols-[minmax(0,1fr)] type-body outline-none",
              "transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            )}
            style={{ width: width === "auto" ? undefined : `var(--container-${width})` }}
          >
            <popup.StyleContextProvider>{render(closeDialog)}</popup.StyleContextProvider>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
