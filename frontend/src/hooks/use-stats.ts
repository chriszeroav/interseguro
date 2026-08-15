import { useState } from "react";
import { toast } from "sonner";

import { toErrorMessage } from "@/lib/errors";
import { fetchStats } from "@/services/stats";
import type { Matrix, StatsResult } from "@/types/api";
import type { StepStatus } from "@/types/pipeline";

export const useStats = () => {
  const [status, setStatus] = useState<StepStatus>("idle");
  const [stats, setStats] = useState<StatsResult | null>(null);

  const execute = async (q: Matrix, r: Matrix): Promise<StatsResult | null> => {
    setStats(null);
    setStatus("loading");

    try {
      const result = await fetchStats(q, r);
      setStats(result);
      setStatus("success");
      return result;
    } catch (error) {
      setStatus("error");
      toast.error(toErrorMessage(error));
      return null;
    }
  };

  return { stats, status, execute };
};
