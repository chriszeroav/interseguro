import { StepStatusIcon } from "@/components/step-status-icon";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatNumber } from "@/services/matrix";
import type { StatsResult } from "@/types/api";
import type { StepStatus } from "@/types/pipeline";

const STAT_ROWS: { label: string; key: "max" | "min" | "average" | "sum" }[] = [
  { label: "Máximo", key: "max" },
  { label: "Mínimo", key: "min" },
  { label: "Promedio", key: "average" },
  { label: "Suma", key: "sum" },
];

const DIAGONAL_VARIANTS: Record<string, "default" | "secondary" | "outline"> = {
  ambas: "default",
  q: "secondary",
  r: "secondary",
  ninguna: "outline",
};

interface StatsPanelProps {
  stats: StatsResult | null;
  status: StepStatus;
}

export const StatsPanel = ({ stats, status }: StatsPanelProps) => {
  return (
    <Card>
      <CardHeader>
        <CardAction>
          <StepStatusIcon status={status} />
        </CardAction>
        <CardTitle>Estadísticas</CardTitle>
      </CardHeader>
      <CardContent className="pb-(--card-spacing)">
        {!stats && (
          <div className="rounded-lg border border-dashed py-12 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Las estadísticas aparecerán aquí
            </p>
          </div>
        )}

        {stats && (
          <dl className="divide-y">
            {STAT_ROWS.map(({ label, key }) => (
              <div
                key={key}
                className="flex items-center justify-between py-2.5"
              >
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-mono text-sm font-medium tabular-nums">
                  {formatNumber(stats[key])}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-sm text-muted-foreground">Diagonal</dt>
              <dd>
                <Badge variant={DIAGONAL_VARIANTS[stats.diagonal] ?? "outline"}>
                  {stats.diagonal}
                </Badge>
              </dd>
            </div>
          </dl>
        )}
      </CardContent>
    </Card>
  );
};
