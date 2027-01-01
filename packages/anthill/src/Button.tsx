"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";
import { type MouseEventHandler, type ReactNode, useContext } from "react";
import { FormContext } from "./FormContext.js";

type Props = {
  children: ReactNode;
  disabled?: boolean;
} & (
  | {
      href: string;
    }
  | ({
      onClick?: MouseEventHandler<HTMLButtonElement>;
    } & (
      | {
          submit?: false;
        }
      | {
          submit: true;
          dangerous?: boolean;
        }
    ))
);

const BASE_CLASS_NAME = [
  "focus-ring inline-block cursor-pointer select-none rounded-[0.25rlh] px-[2ch] py-[0.5rlh] text-center [font:var(--font-regular-bold)]",
  "shadow-[1px_1px_3px_rgb(0_0_0/0.15)] dark:shadow-none",
  "motion-safe:not-dark:hover:not-data-disabled:-translate-0.5 motion-safe:not-dark:hover:not-data-disabled:shadow-[3px_3px_3px_rgb(0_0_0/0.15)]",
  "motion-safe:not-dark:active:not-data-disabled:translate-0 motion-safe:not-dark:active:not-data-disabled:shadow-[1px_1px_3px_rgb(0_0_0/0.15)] active:transition-none",
  "data-disabled:cursor-not-allowed data-disabled:bg-[color:light-dark(var(--color-gray-t4),var(--color-gray-s4))] data-disabled:text-[color:light-dark(var(--color-gray-t1),var(--color-gray-s1))] data-disabled:shadow-none",
].join(" ");

const TONE_CLASS_NAMES = {
  default:
    "bg-[color:light-dark(var(--color-gray-t2),var(--color-gray-s2))] text-[color:light-dark(var(--color-black),var(--color-white))] dark:hover:not-data-disabled:shadow-[0_0_12px_var(--color-gray-s1)]",
  submit: "bg-accent text-contrast dark:hover:not-data-disabled:shadow-[0_0_12px_var(--color-accent)]",
  dangerous:
    "bg-[color:light-dark(var(--color-red-s2),var(--color-red-s3))] text-white dark:hover:not-data-disabled:shadow-[0_0_12px_light-dark(var(--color-red-s2),var(--color-red-s3))]",
} as const;

export const Button = ({ children, disabled = false, ...props }: Props) => {
  const form = useContext(FormContext);

  if ("href" in props) {
    return (
      <a
        aria-disabled={disabled ? true : undefined}
        className={clsx(BASE_CLASS_NAME, TONE_CLASS_NAMES.default)}
        data-disabled={disabled ? "" : undefined}
        href={disabled ? undefined : props.href}
      >
        {children}
      </a>
    );
  }

  const tone = props.submit ? (props.dangerous ? "dangerous" : "submit") : "default";

  return (
    <BaseButton
      className={clsx(BASE_CLASS_NAME, TONE_CLASS_NAMES[tone])}
      disabled={disabled || form?.disabled}
      onClick={props.onClick}
      type={props.submit === true ? "submit" : "button"}
    >
      {children}
    </BaseButton>
  );
};
