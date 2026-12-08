import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Wallet, X, Calculator } from 'lucide-react';
import { STORE_IDS, STORES_META } from '../engine/catalog';
import { ReconciliationReport } from '../engine/reconcile';
import { GameState, StoreId } from '../engine/types';
import { formatRub } from './format';

interface ReconciliationModalProps {
  open: boolean;
  onClose: () => void;
  report: ReconciliationReport;
  state: GameState;
}

export function ReconciliationModal({
  open,
  onClose,
  report,
  state,
}: ReconciliationModalProps) {
  if (!open) return null;

  const { totals } = report;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-zinc-100">
              Сверка итогов и методика расчёта
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs">
          <div
            className={`rounded-xl border p-3 flex items-center gap-2.5 ${
              report.isBalanced
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            {report.isBalanced ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <div>
              <div className="font-bold text-sm">
                {report.isBalanced
                  ? 'Все итоги сходятся с журналом операций (100%)'
                  : 'Обнаружено расхождение при сверке'}
              </div>
              <div className="opacity-85">
                Пересчитано записей журнала: {state.ledger.length}. Проверены касса, остатки и личный капитал.
              </div>
            </div>
          </div>

          {/* Методика расчёта */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-2">
            <h3 className="font-bold text-zinc-200 text-sm">Как считается итог периода</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Начальный капитал:</span>
                <span className="font-semibold text-zinc-200">{formatRub(totals.initialCapital)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Выручка (продажи):</span>
                <span className="font-semibold text-emerald-400">+{formatRub(totals.revenue)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Закупки (ручные + автозаказы):</span>
                <span className="font-semibold text-rose-400">-{formatRub(totals.supplyExpenses)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Операционная прибыль:</span>
                <span className="font-semibold text-zinc-100">{formatRub(totals.operatingProfit)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Вложения в расширение этапов:</span>
                <span className="font-semibold text-fuchsia-300">-{formatRub(totals.expansionExpenses)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Чистый результат бизнеса:</span>
                <span className="font-bold text-amber-300">{formatRub(totals.netBusinessResult)}</span>
              </div>
            </div>

            <div className="pt-2 text-zinc-400 leading-relaxed space-y-1">
              <p>
                <strong className="text-zinc-200">Разделение средств:</strong> вывод денег владельцу (
                <strong className="text-violet-300">{formatRub(totals.ownerWithdrawn)}</strong>) уменьшает кассу магазина, но{' '}
                <strong className="text-zinc-200">не включается в операционные расходы</strong>.
              </p>
              <p>
                <strong className="text-zinc-200">Контрольная формула кассы сети:</strong>{' '}
                {formatRub(totals.initialCapital)} + ({formatRub(totals.netBusinessResult)}) −{' '}
                {formatRub(totals.ownerWithdrawn)} ={' '}
                <strong className="text-emerald-400">{formatRub(totals.expectedNetworkCash)}</strong> (факт:{' '}
                <strong className="text-emerald-400">{formatRub(totals.totalNetworkCash)}</strong>).
              </p>
            </div>
          </div>

          {/* Сверка по филиалам */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
                  <th className="p-2.5">Филиал</th>
                  <th className="p-2.5 text-right">Касса факт</th>
                  <th className="p-2.5 text-right">По журналу</th>
                  <th className="p-2.5 text-right">Выручка</th>
                  <th className="p-2.5 text-right">Закупки</th>
                  <th className="p-2.5 text-center">Сверка</th>
                </tr>
              </thead>
              <tbody>
                {STORE_IDS.filter((id) => state.stores[id].unlocked).map((storeId) => {
                  const check = report.storeChecks[storeId];
                  const ok = check.cashMatches && check.stockMatches;
                  return (
                    <tr key={storeId} className="border-b border-zinc-800/60 last:border-b-0">
                      <td className="p-2.5 font-medium text-zinc-200">{STORES_META[storeId].name}</td>
                      <td className="p-2.5 text-right text-zinc-200">{formatRub(check.actualCash)}</td>
                      <td className="p-2.5 text-right text-zinc-300">{formatRub(check.ledgerCash)}</td>
                      <td className="p-2.5 text-right text-emerald-400">{formatRub(check.revenue)}</td>
                      <td className="p-2.5 text-right text-sky-300">{formatRub(check.supplyExpenses)}</td>
                      <td className="p-2.5 text-center">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            ok ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
                          }`}
                        >
                          {ok ? 'OK' : 'Ошибка'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
  state: GameState;
  defaultStoreId: StoreId;
  onWithdraw: (storeId: StoreId, amount: number) => void;
}

export function WithdrawModal({
  open,
  onClose,
  state,
  defaultStoreId,
  onWithdraw,
}: WithdrawModalProps) {
  const [storeId, setStoreId] = useState<StoreId>(defaultStoreId);
  const [amountInput, setAmountInput] = useState('500');

  if (!open) return null;

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const currentStore = state.stores[storeId] ?? state.stores[defaultStoreId];
  const parsed = Math.floor(Number(amountInput) || 0);
  const valid = parsed > 0 && parsed <= currentStore.cash;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-violet-400" />
            <h2 className="text-base font-bold text-zinc-100">Вывод средств владельцу</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <p className="text-zinc-400 leading-relaxed">
            Деньги переводятся из кассы магазина в ваш <strong className="text-violet-300">личный капитал</strong>. Они учитываются отдельно и не смешиваются с расходами на закупки.
          </p>

          <div>
            <label className="block text-zinc-300 font-semibold mb-1">Магазин-источник</label>
            <select
              value={currentStore.id}
              onChange={(e) => setStoreId(e.target.value as StoreId)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
            >
              {unlockedStores.map((id) => (
                <option key={id} value={id}>
                  {state.stores[id].name} (в кассе: {formatRub(state.stores[id].cash)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-zinc-300 font-semibold mb-1">Сумма вывода (₽)</label>
            <input
              type="number"
              min={1}
              max={currentStore.cash}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
            />
            <div className="flex gap-2 mt-2">
              {[250, 500, 1000, Math.floor(currentStore.cash / 2)].map(
                (preset, idx) =>
                  preset > 0 && (
                    <button
                      key={`${preset}-${idx}`}
                      type="button"
                      onClick={() => setAmountInput(String(preset))}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer"
                    >
                      {idx === 3 ? `50% (${formatRub(preset)})` : formatRub(preset)}
                    </button>
                  )
              )}
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="button"
              disabled={!valid}
              onClick={() => {
                onWithdraw(currentStore.id, parsed);
                onClose();
              }}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-semibold cursor-pointer"
            >
              Забрать {valid ? formatRub(parsed) : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
