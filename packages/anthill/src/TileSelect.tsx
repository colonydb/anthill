"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import objectPath from "object-path";
import { type Dispatch, useContext, useId, useState } from "react";
import { FormContext } from "./FormContext.js";
import { Icon } from "./Icon.js";

type Props<T extends string> = {
  autoFocus?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  options: Array<{
    label: string;
    value: T;
  }>;
} & (
  | {
      value: T | null;
      onChange: Dispatch<T | null>;
    }
  | {
      onChange?: Dispatch<T | null>;
    }
);

export const TileSelect = <T extends string>({
  autoFocus,
  disabled,
  id,
  name,
  options,
  onChange,
  ...props
}: Props<T>) => {
  const form = useContext(FormContext);
  const fallbackName = useId();
  const [state, setState] = useState<T | null>(() => {
    const formValue = form && name ? objectPath.get(form.data, name) : undefined;
    return options.some((option) => option.value === formValue) ? (formValue as T) : null;
  });

  const resolvedName = name ?? fallbackName;
  const resolvedId = id ?? (form?.id && resolvedName ? `${form.id}:${resolvedName}` : resolvedName);
  const value = "value" in props ? props.value : state;

  return (
    <ToggleGroup
      className="flex flex-wrap gap-[0.5rlh]"
      disabled={disabled || form?.disabled}
      id={resolvedId}
      onValueChange={(groupValue) => {
        const nextValue = (groupValue.at(0) as T | undefined) ?? null;
        setState(nextValue);
        if (onChange) onChange(nextValue);
        if (form && name) {
          form.setData((current) => {
            const newValue = structuredClone(current);
            objectPath.set(newValue, name, nextValue);
            return newValue;
          });
        }
      }}
      value={value === null ? [] : [value]}
    >
      {options.map((option, index) => (
        <Toggle
          autoFocus={index === 0 ? (autoFocus ?? false) : false}
          className={[
            "group focus-ring relative grid aspect-square w-[5rlh] cursor-pointer place-content-center rounded-[0.25rlh] p-[0.25rlh] text-center select-none",
            "bg-[color:light-dark(var(--color-gray-t2),var(--color-gray-s2))] shadow-[1px_1px_3px_rgb(0_0_0/0.15)] dark:shadow-none",
            "data-pressed:bg-accent data-pressed:text-contrast",
            "data-disabled:cursor-not-allowed",
            "motion-safe:not-dark:hover:not-data-pressed:not-data-disabled:-translate-0.5 motion-safe:not-dark:hover:not-data-pressed:not-data-disabled:shadow-[3px_3px_3px_rgb(0_0_0/0.15)]",
            "motion-safe:not-dark:active:not-data-pressed:not-data-disabled:translate-0 motion-safe:not-dark:active:not-data-pressed:not-data-disabled:shadow-[1px_1px_3px_rgb(0_0_0/0.15)] active:transition-none",
            "dark:hover:not-data-pressed:not-data-disabled:shadow-[0_0_12px_var(--color-gray-s1)]",
          ].join(" ")}
          key={option.value}
          value={option.value}
        >
          <span className="absolute top-[0.25rlh] left-[0.25rlh] hidden group-data-pressed:block">
            <Icon symbol="Tick" />
          </span>
          {option.label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
};
