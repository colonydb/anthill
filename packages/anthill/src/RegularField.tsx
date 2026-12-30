"use client";

import { Field } from "@base-ui/react/field";
import { type ReactNode, useContext, useMemo } from "react";
import { FormContext } from "./FormContext.js";
import { FormErrorBanner } from "./FormErrorBanner.js";
import { Heading } from "./Heading.js";
import { Inline } from "./Inline.js";
import type { StyleContextConfig } from "./index.js";
import { Section } from "./Section.js";
import { Stack } from "./Stack.js";
import { useStyleContext } from "./useStyleContext.js";
import { clampRange } from "./utils/clampRange.js";

type Props = {
  children: ReactNode;
  description?: ReactNode;
  errors?: Array<{ key: string; message: string }>;
  inputId?: string;
  label: string;
  name?: string;
  required?: boolean;
};

export const RegularField = ({ children, description, errors, inputId, label, name, required }: Props) => {
  const formState = useContext(FormContext);

  const styleContextConfig = useMemo<StyleContextConfig>(
    () => ({
      headingLevel: (value) => clampRange(value, 3, 5),
      spacing: (value) => clampRange(value, 3, 6),
    }),
    [],
  );

  const { styleContextClassName, StyleContextProvider } = useStyleContext(styleContextConfig);

  const resolvedErrors = errors ?? (name ? formState?.errors?.nested?.[name] : undefined) ?? [];

  return (
    <Field.Root className={styleContextClassName} invalid={resolvedErrors.length > 0} name={name}>
      <StyleContextProvider>
        <Section
          title={
            <div className="grid grid-cols-[1fr_auto] gap-x-[1ch]">
              <Field.Label htmlFor={inputId}>
                <Heading tagName="span">{label}</Heading>
              </Field.Label>
              {required ? (
                <div>
                  <Inline font="small-italic" color="gray">
                    Required
                  </Inline>
                </div>
              ) : null}
            </div>
          }
        >
          <Stack>
            {description ? <Field.Description render={<div />}>{description}</Field.Description> : null}
            <FormErrorBanner errors={errors} field={name} />
            <div>{children}</div>
          </Stack>
        </Section>
      </StyleContextProvider>
    </Field.Root>
  );
};
