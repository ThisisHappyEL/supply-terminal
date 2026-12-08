import { Brain, RotateCcw, TrendingDown, TrendingUp } from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STORES_META } from '../engine/catalog';
import { GameState, StoreId } from '../engine/types';

interface AdaptationPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onResetAdaptation: () => void;
}

export function AdaptationPanel({
  state,
  activeStoreId,
  onResetAdaptation,
}: AdaptationPanelProps) {
  const store = state.stores[activeStoreId];
  const unlockedProducts = getUnlockedProducts(state.stage);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
            <Brain className="w-5 h-5 text-amber-400" />
            Инспектор адаптации по накопленным данным
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Параметры обучаются на прошлых событиях и влияют только на будущие заказы и поток покупателей. Проведённые операции в журнале не переписываются.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetAdaptation}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold cursor-pointer self-start"
        >
          <RotateCcw className="w-4 h-4" />
          Сбросить адаптацию
        </button>
      </div>

      {/* Пояснение механики */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-1.5">
          <div className="font-bold text-emerald-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            1. Адаптация спроса покупателей (точка + товар)
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Начальное значение: <strong className="text-zinc-200">100%</strong> (диапазон 50%–160%). Серия из{' '}
            <strong className="text-emerald-300">3 успешных продаж подряд</strong> повышает спрос на{' '}
            <strong className="text-emerald-300">+5%</strong>. Отказ покупателю при пустой полке снижает спрос на{' '}
            <strong className="text-rose-400">-8%</strong>.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-1.5">
          <div className="font-bold text-sky-300 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4" />
            2. Лояльность поставщика (скидка на закупку)
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Начальное значение: <strong className="text-zinc-200">0%</strong> (максимум 15%). Каждые{' '}
            <strong className="text-sky-300">20 закупленных единиц</strong> товара открывают дополнительную скидку{' '}
            <strong className="text-sky-300">+3%</strong> на будущие закупки этой позиции.
          </p>
        </div>
      </div>

      {/* Текущие коэффициенты */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-2.5">Товар ({store.name})</th>
              <th className="p-2.5 text-center">Текущий спрос</th>
              <th className="p-2.5 text-center">Серия продаж</th>
              <th className="p-2.5 text-center">Закуплено всего</th>
              <th className="p-2.5 text-center">Скидка поставщика</th>
            </tr>
          </thead>
          <tbody>
            {unlockedProducts.map((p) => {
              const demand = state.adaptation.demandPercent[activeStoreId][p.id];
              const streak = state.adaptation.successStreak[activeStoreId][p.id];
              const purchased = state.adaptation.purchasedUnits[p.id];
              const discount = state.adaptation.supplierDiscountPct[p.id];
              return (
                <tr key={p.id} className="border-b border-zinc-800/60 last:border-b-0">
                  <td className="p-2.5 font-semibold text-zinc-200">{p.name}</td>
                  <td className="p-2.5 text-center">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        demand > 100
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : demand < 100
                          ? 'bg-rose-500/15 text-rose-300'
                          : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {demand}%
                    </span>
                  </td>
                  <td className="p-2.5 text-center text-zinc-400">{streak} / 3</td>
                  <td className="p-2.5 text-center text-zinc-300">{purchased} ед.</td>
                  <td className="p-2.5 text-center">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        discount > 0
                          ? 'bg-sky-500/15 text-sky-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {discount}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Лог изменений */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Какие данные изменили поведение ({state.adaptation.logs.length})
        </h4>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 divide-y divide-zinc-800/70 max-h-60 overflow-y-auto text-xs">
          {state.adaptation.logs.length === 0 ? (
            <div className="p-4 text-center text-zinc-500">
              Коэффициенты находятся на стартовых значениях (100% спрос, 0% скидка).
            </div>
          ) : (
            state.adaptation.logs.slice(0, 25).map((log) => (
              <div key={log.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-zinc-200">
                    <span className="font-semibold text-amber-300">
                      {log.metric === 'demand' ? 'Спрос' : 'Скидка'}
                    </span>{' '}
                    · {PRODUCT_MAP[log.productId].name}
                    {log.storeId ? ` (${STORES_META[log.storeId].name})` : ''}
                  </div>
                  <div className="text-zinc-400">{log.reason}</div>
                </div>
                <div className="font-mono font-bold text-zinc-100 shrink-0">
                  {log.oldValue}% →{' '}
                  <span className={log.newValue > log.oldValue ? 'text-emerald-400' : 'text-rose-400'}>
                    {log.newValue}%
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
