import { ArrowUpRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { STAGES } from '../engine/catalog';
import { getUpgradeStatus } from '../engine/gameEngine';
import { GameState } from '../engine/types';
import { formatRub } from './format';

interface ProgressionCardProps {
  state: GameState;
  onUpgrade: () => void;
}

export function ProgressionCard({ state, onUpgrade }: ProgressionCardProps) {
  const currentStage = STAGES[state.stage];
  const status = getUpgradeStatus(state);

  if (!status.nextStage || !status.requirements) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-300">
              Этап 3 достигнут: {currentStage.title}
            </h3>
            <p className="text-xs text-zinc-300 mt-0.5">
              Открыты все 3 филиала и полный ассортимент оборудования. Управляйте ценами, остатками и автозаказами по всей сети.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const nextConfig = STAGES[status.nextStage];
  const req = status.requirements;
  const opsDone = status.currentOperations >= req.minOperations;
  const revDone = status.currentRevenue >= req.minRevenue;
  const cashDone = status.primaryCash >= req.cost;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Развитие бизнеса
            </span>
            <span className="text-xs text-zinc-500">→</span>
            <span className="text-sm font-bold text-zinc-100">
              Следующий этап: {nextConfig.title}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
            {nextConfig.features.map((feat) => (
              <span
                key={feat}
                className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
              >
                + {feat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                opsDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Успешных операций</span>
                {opsDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {status.currentOperations} / {req.minOperations}
              </div>
            </div>

            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                revDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Выручка бизнеса</span>
                {revDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {formatRub(status.currentRevenue)} / {formatRub(req.minRevenue)}
              </div>
            </div>

            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                cashDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Касса «Ствол №1»</span>
                {cashDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {formatRub(status.primaryCash)} / {formatRub(req.cost)}
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            disabled={!status.canUpgrade}
            onClick={onUpgrade}
            className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition ${
              status.canUpgrade
                ? 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/20 cursor-pointer'
                : 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            Открыть «{nextConfig.title}» ({formatRub(req.cost)})
          </button>
        </div>
      </div>
    </div>
  );
}
