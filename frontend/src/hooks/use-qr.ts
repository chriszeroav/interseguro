import { useState } from "react";
import { toast } from "sonner";

import { toErrorMessage } from "@/lib/errors";
import { fetchQR } from "@/services/qr";
import type { Matrix, QRResult } from "@/types/api";
import type { StepStatus } from "@/types/pipeline";

export const useQr = () => {
  const [status, setStatus] = useState<StepStatus>("idle");
  const [qr, setQr] = useState<QRResult | null>(null);

  const execute = async (matrix: Matrix): Promise<QRResult | null> => {
    setQr(null);
    setStatus("loading");

    try {
      const result = await fetchQR(matrix);
      setQr(result);
      setStatus("success");
      return result;
    } catch (error) {
      setStatus("error");
      toast.error(toErrorMessage(error));
      return null;
    }
  };

  return { qr, status, execute };
};
