"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";
import { actionClassName } from "./Action.js";
import { Header } from "./Header.js";
import { Icon } from "./Icon.js";

type Props = {
  close: () => void;
} & Omit<ComponentProps<typeof Header>, "actions">;

/**
 * A `<Header>` for use inside a `<Dialog>`: it labels the dialog and adds a close action.
 */
export const DialogHeader = ({ children, close, ...headerProps }: Props) => (
  <Header
    actions={
      <BaseDialog.Close aria-label="Close" className={actionClassName()} onClick={close} title="Close">
        <Icon symbol="Remove" fontSize="subheading" />
      </BaseDialog.Close>
    }
    {...headerProps}
  >
    <BaseDialog.Title render={<div />}>{children}</BaseDialog.Title>
  </Header>
);
