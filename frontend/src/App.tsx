import { Toaster } from "sonner";

import { MatrixInputCard } from "@/components/matrix-input-card";
import { QrPanel } from "@/components/qr-panel";
import { StatsPanel } from "@/components/stats-panel";
import { useQr } from "@/hooks/use-qr";
import { useStats } from "@/hooks/use-stats";
import type { Matrix } from "@/types/api";

const App = () => {
  const qr = useQr();
  const stats = useStats();

  const running = qr.status === "loading" || stats.status === "loading";

  const handleRun = async (matrix: Matrix) => {
    const result = await qr.execute(matrix);
    if (result) {
      await stats.execute(result.q, result.r);
    }
  };

  return (
    <div className="min-h-dvh">
      <header className="border-b ">
        <div className="mx-auto w-full max-w-6xl px-6 py-3">
          <h1 className="font-heading text-sm leading-tight font-semibold">
            Factorización QR y estadísticas
          </h1>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-6 py-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-start">
        <MatrixInputCard running={running} onRun={handleRun} />
        <section className="grid gap-4 xl:grid-cols-2">
          <QrPanel qr={qr.qr} status={qr.status} />
          <StatsPanel stats={stats.stats} status={stats.status} />
        </section>
      </main>

      <Toaster richColors position="bottom-right" />
    </div>
  );
};

export default App;
