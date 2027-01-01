"use client";

import { Input } from "@base-ui/react/input";
import clsx from "clsx";
import objectPath from "object-path";
import { type Dispatch, useContext, useMemo } from "react";
import { FormContext } from "./FormContext.js";
import type { StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";
import { resolveInputValues } from "./utils/resolveInputValues.js";

type Props = {
  autoFocus?: boolean;
  disabled?: boolean;
  id?: string;
  type?: "email" | "text";
} & (
  | {
      name?: string;
      onChange: Dispatch<string>;
      persistedValue?: undefined;
      value: string;
    }
  | {
      name?: string;
      onChange: Dispatch<string>;
      persistedValue?: string;
    }
  | {
      name: string;
      onChange?: Dispatch<string>;
      persistedValue?: string;
    }
) &
  (
    | {
        allowBlank?: boolean;
        seamless: true;
        placeholder: string;
      }
    | {
        allowBlank?: true;
        seamless?: false;
        placeholder?: string;
      }
  );

const SHARED_CLASS_NAME =
  "focus-ring [field-sizing:content] placeholder:text-[color:light-dark(var(--color-gray-t3),var(--color-gray-s3))]";

const REGULAR_CLASS_NAME = [
  "block min-h-[calc(var(--context-spacing)*2+1lh)] w-full rounded-(--space-n4) bg-(--context-background) p-(--context-spacing)",
  "shadow-[inset_1px_1px_3px_var(--shadow-color)] [--shadow-color:color-mix(in_oklch,var(--color-black)_20%,transparent)] dark:[--shadow-color:color-mix(in_oklch,var(--color-black)_80%,transparent)]",
  "data-disabled:text-gray-s2 data-disabled:shadow-none contrast-more:outline-1 contrast-more:outline-current",
].join(" ");

const SEAMLESS_CLASS_NAME = "rounded-(--space-n4) align-top";

export const StringInput = ({
  allowBlank = false,
  autoFocus,
  disabled,
  id,
  name,
  onChange,
  placeholder,
  seamless = false,
  type = "text",
  ...props
}: Props) => {
  const form = useContext(FormContext);

  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      spacing: (value) => clampRange(value, 4, 6),
    }),
    [],
  );

  const { styleContextClassName } = useStyleContext(styleContextConfig);

  const { resolvedValue, resolvedPersistedValue } = resolveInputValues(
    {
      name,
      ...props,
    },
    form,
    (value) => typeof value === "string",
  );

  const resolvedId = id ?? (form?.id && name ? `${form.id}:${name}` : name);

  return (
    <Input
      autoFocus={autoFocus ?? false}
      className={clsx(styleContextClassName, SHARED_CLASS_NAME, seamless ? SEAMLESS_CLASS_NAME : REGULAR_CLASS_NAME)}
      defaultValue={"value" in props === false && resolvedValue === undefined ? resolvedPersistedValue : undefined}
      disabled={disabled || form?.disabled}
      id={resolvedId}
      key={resolvedId}
      name={name}
      onBlur={
        seamless
          ? (event) => {
              if (event.currentTarget.value !== resolvedPersistedValue) {
                if (allowBlank === false && event.currentTarget.value.trim() === "") {
                  event.currentTarget.value = resolvedPersistedValue ?? "";
                } else if (event.currentTarget.form) {
                  event.currentTarget.form.requestSubmit();
                }
              }
            }
          : undefined
      }
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === "Return") && event.shiftKey === false) {
          event.preventDefault();
          if (seamless) {
            event.currentTarget.blur();
          } else if (event.currentTarget.form) {
            event.currentTarget.form.requestSubmit();
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          if (seamless) event.currentTarget.value = resolvedPersistedValue ?? "";
          event.currentTarget.blur();
        }
      }}
      onValueChange={(value) => {
        if (onChange) onChange(value);
        if (form && name) {
          form.setData((current) => {
            const newValue = structuredClone(current);
            objectPath.set(newValue, name, value);
            return newValue;
          });
        }
      }}
      placeholder={placeholder}
      render={type === "text" ? <textarea /> : undefined}
      type={type === "text" ? undefined : type}
      value={resolvedValue}
    />
  );
};
