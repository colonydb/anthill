import type { JSX, Key, ReactNode } from "react";
import { FormStatus } from "./FormStatus.js";

type Props = {
  buttons?: Array<{ content: ReactNode; key: Key }>;
  children?: ReactNode;
  tagName?: keyof JSX.IntrinsicElements;
};

export const FormFooter = ({ buttons, children, tagName: Tag = "footer" }: Props) => (
  <Tag className="grid auto-rows-[minmax(0,max-content)] grid-cols-[auto_1fr] items-center gap-[0.5rlh] max-[30rlh]:grid-cols-1 max-[30rlh]:grid-rows-[auto_auto]">
    <div className="grid grid-flow-col items-center gap-[0.5rlh] max-[30rlh]:grid-flow-row">
      {buttons
        ? buttons.map(({ content, key }) => (
            <div className="grid justify-stretch max-[30rlh]:order-2 max-[30rlh]:justify-self-stretch" key={key}>
              {content}
            </div>
          ))
        : null}
      <div className="max-[30rlh]:order-1 max-[30rlh]:justify-self-center">
        <FormStatus />
      </div>
    </div>
    {children ? <div className="justify-self-end max-[30rlh]:justify-self-center">{children}</div> : null}
  </Tag>
);
