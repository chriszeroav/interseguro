import { MatrixGrid } from "@/components/matrix-grid";
import { StepStatusIcon } from "@/components/step-status-icon";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { QRResult } from "@/types/api";
import type { StepStatus } from "@/types/pipeline";

interface QrPanelProps {
  qr: QRResult | null;
  status: StepStatus;
}

export const QrPanel = ({ qr, status }: QrPanelProps) => {
  return (
    <Card>
      <CardHeader>
        <CardAction>
          <StepStatusIcon status={status} />
        </CardAction>
        <CardTitle>Factorización QR</CardTitle>
      </CardHeader>
      <CardContent className="pb-(--card-spacing)">
        {!qr && (
          <div className="rounded-lg border border-dashed py-12 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Los resultados de Q y R aparecerán aquí
            </p>
          </div>
        )}

        {qr && (
          <div className="space-y-5">
            <MatrixGrid label="Q" matrix={qr.q} />
            <MatrixGrid label="R" matrix={qr.r} />
          </div>
        )}
      </CardContent>
    </Card>
  );
};
