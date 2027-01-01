import type { Key, ReactNode } from "react";

type Props<Col extends string> = {
  cols: { [col in Col]: string | null };
  rows: Array<{ key: Key; values: { [col in Col]: ReactNode } }>;
};

const ROW_GROUP_CLASS_NAME = "col-span-full grid grid-cols-subgrid";

const ROW_CLASS_NAME = "col-span-full grid grid-cols-subgrid gap-x-[1rlh]";

const CELL_CLASS_NAME =
  "grid content-center justify-stretch py-[calc(var(--context-spacing)/2)] first:ps-(--context-spacing) last:pe-(--context-spacing)";

export const CardTable = <Col extends string>({ cols, rows }: Props<Col>) => {
  const colKeys = Object.keys(cols) as Array<Col>;
  return (
    <table className="grid grid-cols-[repeat(var(--columns),minmax(0,auto))]" style={{ "--columns": colKeys.length }}>
      <thead className={ROW_GROUP_CLASS_NAME}>
        <tr className={ROW_CLASS_NAME}>
          {colKeys.map((col) => (
            <th className={`${CELL_CLASS_NAME} type-bold text-start`} key={col} scope="col">
              {cols[col]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={ROW_GROUP_CLASS_NAME}>
        {rows.map((row) => (
          <tr className={`${ROW_CLASS_NAME} border-t border-(--context-border-color)`} key={row.key}>
            {colKeys.map((col) => (
              <td className={CELL_CLASS_NAME} key={col}>
                {row.values[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
