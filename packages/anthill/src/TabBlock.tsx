"use client";

import { Tabs } from "@base-ui/react/tabs";
import clsx from "clsx";
import type { Key, ReactNode } from "react";
import { useMemo } from "react";
import { Block } from "./Block.js";
import type { StyleContextConfig } from "./index.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  items: Array<{
    content?: ReactNode;
    key: Key;
    label: string;
  }>;
  onChange?: (key: Key) => void;
  seamless?: boolean;
};

export const TabBlock = ({ items, onChange, seamless }: Props) => {
  const listStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => clampRange(value + 1, 5, 6),
    }),
    [],
  );

  const { styleContextClassName } = useStyleContext(listStyleContextConfig);

  const contentStyleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      container: (value) => (seamless ? value : value + 1),
      headingLevel: (value) => (seamless ? value : value + 1),
      spacing: (value) => (seamless ? value : value + 1),
    }),
    [seamless],
  );

  return (
    <Tabs.Root
      className={clsx(
        !seamless &&
          "overflow-hidden rounded-(--context-border-radius) border border-(--context-border-color) bg-(--context-background)",
      )}
      defaultValue={items.at(0)?.key}
      onValueChange={(value: Key) => {
        if (onChange) onChange(value);
      }}
    >
      <Tabs.List
        className={clsx(styleContextClassName, "relative flex border-b border-(--context-border-color) type-body")}
      >
        {items.map((item) => (
          <Tabs.Tab
            className="focus-ring cursor-pointer px-(--context-spacing) py-[calc(var(--context-spacing)/2)] [--focus-ring-offset:-2px] select-none hover:text-accent"
            key={item.key}
            value={item.key}
          >
            {item.label}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator className="absolute bottom-[-1px] left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-accent transition-[translate,width] duration-200 ease-in-out" />
      </Tabs.List>
      {items.map((item) =>
        item.content !== null && item.content !== undefined ? (
          <Tabs.Panel className="outline-none" key={item.key} value={item.key}>
            <Block
              className={seamless ? "py-(--context-spacing)" : "p-(--context-spacing)"}
              {...contentStyleContextConfig}
            >
              {item.content}
            </Block>
          </Tabs.Panel>
        ) : null,
      )}
    </Tabs.Root>
  );
};
