import { formatNumber } from "@/services/matrix";
import type { Matrix } from "@/types/api";

interface MatrixGridProps {
  label: string;
  matrix: Matrix;
}

export const MatrixGrid = ({ label, matrix }: MatrixGridProps) => {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-sm font-semibold">{label}</span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {rows}×{cols}
        </span>
      </div>
      <div className="overflow-x-auto rounded-lg border bg-muted/40 p-3">
        <table className="w-full border-collapse">
          <tbody>
            {matrix.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-border/60 last:border-b-0"
              >
                <td className="pr-1.5 align-middle text-muted-foreground/50 select-none">
                  [
                </td>
                {row.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className="border-r border-border/60 px-2.5 py-1 text-right font-mono text-xs tabular-nums last:border-r-0"
                  >
                    {formatNumber(value)}
                  </td>
                ))}
                <td className="pl-1.5 align-middle text-muted-foreground/50 select-none">
                  ]
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
