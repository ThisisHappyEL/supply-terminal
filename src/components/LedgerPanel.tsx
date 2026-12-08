import { useMemo, useState } from 'react';
import { Calculator, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { PRODUCT_MAP, PRODUCTS, STORE_IDS, STORES_META } from '../engine/catalog';
import { ReconciliationReport } from '../engine/reconcile';
import { GameState, LedgerEntryType, ProductId, StoreId } from '../engine/types';
import { formatRub, formatSignedRub, LEDGER_TYPE_META } from './format';

interface LedgerPanelProps {
  state: GameState;
  report: ReconciliationReport;
  onOpenReconciliation: () => void;
}

const PAGE_SIZE = 12;

export function LedgerPanel({ state, report, onOpenReconciliation }: LedgerPanelProps) {
  const [search, setSearch] = useState('');
  const [storeFilter, setStoreFilter] = useState<'all' | StoreId>('all');
  const [productFilter, setProductFilter] = useState<'all' | ProductId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | LedgerEntryType>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    // Показываем свежие операции сверху
    const reversed = [...state.ledger].reverse();
    return reversed.filter((entry) => {
      if (storeFilter !== 'all' && entry.storeId !== storeFilter) return false;
      if (productFilter !== 'all' && entry.productId !== productFilter) return false;
      if (typeFilter !== 'all' && entry.type !== typeFilter) return false;
      if (q) {
        const productName = entry.productId ? PRODUCT_MAP[entry.productId].name.toLowerCase() : '';
        const storeName = STORES_META[entry.storeId].name.toLowerCase();
        const matches =
          entry.note.toLowerCase().includes(q) ||
          entry.id.toLowerCase().includes(q) ||
          productName.includes(q) ||
          storeName.includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [state.ledger, storeFilter, productFilter, typeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const filteredStats = useMemo(() => {
    let salesSum = 0;
    let supplySum = 0;
    for (const e of filtered) {
      if (e.type === 'sale') salesSum += e.totalAmount;
      if (e.type === 'supply' || e.type === 'auto_supply') supplySum += e.totalAmount;
    }
    return { salesSum, supplySum };
  }, [filtered]);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100">Неизменяемый журнал операций</h3>
          <p className="text-xs text-zinc-400">
            Каждая запись отражает движение денег, изменение остатков и баланс точки после операции.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReconciliation}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer self-start ${
            report.isBalanced
              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
          }`}
        >
          <Calculator className="w-4 h-4" />
          {report.isBalanced ? 'Сверка с журналом: Сходится' : 'Сверка: Расхождение'}
        </button>
      </div>

      {/* Фильтры */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Поиск по описанию, ID, товару..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        <select
          value={storeFilter}
          onChange={(e) => {
            setStoreFilter(e.target.value as 'all' | StoreId);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все магазины</option>
          {STORE_IDS.map((id) => (
            <option key={id} value={id}>
              {STORES_META[id].name}
            </option>
          ))}
        </select>

        <select
          value={productFilter}
          onChange={(e) => {
            setProductFilter(e.target.value as 'all' | ProductId);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все товары</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value as 'all' | LedgerEntryType);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все типы операций</option>
          {(Object.keys(LEDGER_TYPE_META) as LedgerEntryType[]).map((t) => (
            <option key={t} value={t}>
              {LEDGER_TYPE_META[t].label}
            </option>
          ))}
        </select>
      </div>

      {/* Сводка по выборке */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-2 text-xs">
        <div className="text-zinc-400">
          Найдено записей: <strong className="text-zinc-100">{filtered.length}</strong> из{' '}
          {state.ledger.length}
        </div>
        <div className="flex flex-wrap gap-4">
          <span>
            Продажи в выборке:{' '}
            <strong className="text-emerald-400">{formatRub(filteredStats.salesSum)}</strong>
          </span>
          <span>
            Закупки в выборке:{' '}
            <strong className="text-sky-300">{formatRub(filteredStats.supplySum)}</strong>
          </span>
        </div>
      </div>

      {/* Таблица операций */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-2.5"># / День</th>
              <th className="p-2.5">Магазин</th>
              <th className="p-2.5">Операция</th>
              <th className="p-2.5">Товар и кол-во</th>
              <th className="p-2.5 text-right">Касса Δ</th>
              <th className="p-2.5 text-right">Остаток Δ</th>
              <th className="p-2.5 text-right">Касса после</th>
              <th className="p-2.5">Комментарий</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-zinc-500">
                  Операции по заданным фильтрам отсутствуют.
                </td>
              </tr>
            ) : (
              pageItems.map((entry) => {
                const meta = LEDGER_TYPE_META[entry.type];
                const product = entry.productId ? PRODUCT_MAP[entry.productId] : null;
                return (
                  <tr
                    key={entry.id}
                    className="border-b border-zinc-800/60 last:border-b-0 hover:bg-zinc-900/40"
                  >
                    <td className="p-2.5 whitespace-nowrap text-zinc-400">
                      <span className="font-mono text-zinc-300">#{entry.seq}</span> · Д{entry.day}
                    </td>
                    <td className="p-2.5 whitespace-nowrap font-medium text-zinc-200">
                      {STORES_META[entry.storeId].name}
                    </td>
                    <td className="p-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      {entry.isAuto && entry.type === 'rejected_supply' && (
                        <span className="ml-1 text-[10px] text-amber-400 font-semibold">[АВТО]</span>
                      )}
                    </td>
                    <td className="p-2.5 whitespace-nowrap text-zinc-300">
                      {product ? `${product.name} × ${entry.quantity}` : '—'}
                    </td>
                    <td
                      className={`p-2.5 text-right whitespace-nowrap font-semibold ${
                        entry.cashDelta > 0
                          ? 'text-emerald-400'
                          : entry.cashDelta < 0
                          ? 'text-rose-400'
                          : 'text-zinc-500'
                      }`}
                    >
                      {formatSignedRub(entry.cashDelta)}
                    </td>
                    <td
                      className={`p-2.5 text-right whitespace-nowrap font-semibold ${
                        entry.stockDelta > 0
                          ? 'text-sky-300'
                          : entry.stockDelta < 0
                          ? 'text-amber-300'
                          : 'text-zinc-500'
                      }`}
                    >
                      {entry.stockDelta > 0 ? `+${entry.stockDelta}` : entry.stockDelta}
                      {entry.stockAfter !== undefined && (
                        <span className="text-[10px] text-zinc-500 ml-1">({entry.stockAfter})</span>
                      )}
                    </td>
                    <td className="p-2.5 text-right whitespace-nowrap font-semibold text-zinc-200">
                      {formatRub(entry.balanceAfter)}
                    </td>
                    <td className="p-2.5 text-zinc-400 max-w-xs truncate" title={entry.note}>
                      {entry.note}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Пагинация */}
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>
          Страница {safePage} из {totalPages}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 disabled:opacity-40 text-zinc-200 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Назад
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 disabled:opacity-40 text-zinc-200 cursor-pointer"
          >
            Вперёд
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
