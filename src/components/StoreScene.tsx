import {
  Bot,
  CalendarPlus,
  FastForward,
  HardHat,
  PackagePlus,
  ShoppingBag,
  Truck,
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';
import { getUnlockedProducts, STAGES } from '../engine/catalog';
import { getEffectiveUnitCost, getMaxStockForStage } from '../engine/gameEngine';
import { GameState, ProductId, StageId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface StoreSceneProps {
  state: GameState;
  activeStoreId: StoreId;
  onQuickBuy: (productId: ProductId, qty: number) => void;
  onQuickSell: (productId: ProductId) => void;
  onServeOneCustomer: () => void;
  onSimulateDays: (days: number) => void;
  onSimulateWave: (count: number) => void;
}

function StageIllustration({ stage, hasAutoSupply }: { stage: StageId; hasAutoSupply: boolean }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full h-32 rounded-lg bg-zinc-950/90 border border-zinc-800/90"
      aria-label={`Схема объекта: ${STAGES[stage].title}`}
    >
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#27272a" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="132" fill="url(#grid)" />
      <line x1="0" y1="112" x2="360" y2="112" stroke="#52525b" strokeWidth="2" />
      <line x1="0" y1="117" x2="360" y2="117" stroke="#3f3f46" strokeWidth="1" strokeDasharray="6 4" />

      <g opacity="0.45">
        <path d="M24 112 L42 26 L58 112" fill="none" stroke="#71717a" strokeWidth="2" />
        <line x1="30" y1="74" x2="52" y2="74" stroke="#71717a" strokeWidth="1.5" />
        <circle cx="42" cy="26" r="8" fill="none" stroke="#f59e0b" strokeWidth="2" />
      </g>

      {stage === 'stall' && (
        <g>
          <rect x="115" y="54" width="128" height="58" rx="4" fill="#27272a" stroke="#71717a" strokeWidth="2" />
          <path d="M108 54 L250 54 L240 42 L118 42 Z" fill="#f59e0b" opacity="0.85" />
          <rect x="132" y="68" width="58" height="24" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="204" y="66" width="24" height="46" rx="2" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
          <text x="161" y="84" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ЛАРЁК
          </text>
        </g>
      )}

      {stage === 'store' && (
        <g>
          <rect x="86" y="42" width="186" height="70" rx="4" fill="#27272a" stroke="#a1a1aa" strokeWidth="2" />
          <rect x="80" y="34" width="198" height="10" rx="2" fill="#f59e0b" />
          <rect x="100" y="58" width="84" height="30" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="198" y="64" width="56" height="48" rx="2" fill="#18181b" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="252" y1="34" x2="252" y2="14" stroke="#a1a1aa" strokeWidth="2" />
          <circle cx="252" cy="14" r="4" fill={hasAutoSupply ? '#f59e0b' : '#52525b'} />
          <text x="142" y="77" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            МАГАЗИН СЕКТОРА
          </text>
          <text x="226" y="86" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            ДОК
          </text>
        </g>
      )}

      {stage === 'network' && (
        <g>
          <rect x="74" y="34" width="212" height="78" rx="5" fill="#1f2937" stroke="#f59e0b" strokeWidth="2" />
          <rect x="88" y="22" width="70" height="12" rx="2" fill="#f59e0b" />
          <rect x="198" y="22" width="72" height="12" rx="2" fill="#10b981" />
          <rect x="90" y="50" width="96" height="36" rx="2" fill="#09090b" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="200" y="56" width="70" height="56" rx="2" fill="#111827" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="312" cy="40" r="8" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <circle cx="334" cy="70" r="8" fill="#18181b" stroke="#38bdf8" strokeWidth="2" />
          <line x1="286" y1="54" x2="306" y2="43" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="286" y1="70" x2="326" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="138" y="72" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ХАБ СНАБЖЕНИЯ
          </text>
          <text x="235" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            РАМПА ×3
          </text>
        </g>
      )}

      <g transform="translate(290, 88)">
        <rect x="0" y="6" width="38" height="16" rx="2" fill="#3f3f46" stroke="#71717a" strokeWidth="1.2" />
        <rect x="38" y="10" width="14" height="12" rx="2" fill="#f59e0b" />
        <circle cx="10" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
        <circle cx="42" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function StoreScene({
  state,
  activeStoreId,
  onQuickBuy,
  onQuickSell,
  onServeOneCustomer,
  onSimulateDays,
  onSimulateWave,
}: StoreSceneProps) {
  const store = state.stores[activeStoreId];
  const unlockedProducts = getUnlockedProducts(state.stage);
  const maxStock = getMaxStockForStage(state);

  // Читаем актуальные события точки напрямую из единого журнала операций
  const storeLedgerDesc = [...state.ledger]
    .reverse()
    .filter((e) => e.storeId === activeStoreId);

  const lastSupplyEntry = storeLedgerDesc.find(
    (e) => e.type === 'supply' || e.type === 'auto_supply' || e.type === 'rejected_supply'
  );

  const storeFeed = storeLedgerDesc
    .filter(
      (e) =>
        e.type === 'sale' ||
        e.type === 'rejected_sale' ||
        e.type === 'auto_supply' ||
        e.type === 'rejected_supply'
    )
    .slice(0, 6);

  const hasEnabledRules = state.automationRules.some((r) => r.enabled);

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {store.sector}
            </span>
            <h2 className="text-lg font-bold text-zinc-100">{store.name} — Оперативная сцена</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">{store.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onServeOneCustomer}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
          >
            <HardHat className="w-4 h-4" />
            Принять покупателя
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 transition cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            +1 игровой день
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(5)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <FastForward className="w-4 h-4 text-amber-400" />
            +5 дней
          </button>
          <button
            type="button"
            onClick={() => onSimulateWave(30)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <Users className="w-4 h-4 text-sky-400" />
            +30 покупателей
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 space-y-3">
          <StageIllustration stage={state.stage} hasAutoSupply={hasEnabledRules} />

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-sky-400" />
                Зона разгрузки поставщика
              </span>
              {state.stage !== 'stall' && (
                <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                  <Bot className="w-3.5 h-3.5" />
                  {hasEnabledRules ? 'Автозаказ активен' : 'Автозаказ выкл.'}
                </span>
              )}
            </div>
            {lastSupplyEntry ? (
              <div key={lastSupplyEntry.id} className="animate-pop-in space-y-0.5">
                <p
                  className={`text-xs ${
                    lastSupplyEntry.type === 'rejected_supply'
                      ? 'text-rose-400'
                      : lastSupplyEntry.type === 'auto_supply'
                      ? 'text-amber-300'
                      : 'text-sky-300'
                  }`}
                >
                  {lastSupplyEntry.note}
                </p>
                <span className="text-[10px] text-zinc-500">
                  Операция #{lastSupplyEntry.seq} · День {lastSupplyEntry.day}
                </span>
              </div>
            ) : (
              <p className="text-xs text-zinc-500">Рампа свободна. Закажите партию товаров со склада.</p>
            )}
          </div>
        </div>

        <div className="xl:col-span-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
              Витрина точки (ёмкость полки: {maxStock} ед.)
            </h3>
            <span className="text-xs text-zinc-400">
              Касса точки: <strong className="text-emerald-400">{formatRub(store.cash)}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {unlockedProducts.map((product) => {
              const stock = store.inventory[product.id];
              const pct = Math.min(100, Math.round((stock / maxStock) * 100));
              const unitCost = getEffectiveUnitCost(state, product.id);
              const price = store.prices[product.id];
              const demandPct = state.adaptation.demandPercent[activeStoreId][product.id];
              const hasRule = state.automationRules.some(
                (r) => r.enabled && r.storeId === activeStoreId && r.productId === product.id
              );

              return (
                <div
                  key={product.id}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-xs font-semibold text-zinc-100 leading-tight">
                        {product.name}
                      </span>
                      {hasRule && (
                        <span
                          title="Настроено правило автозаказа"
                          className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold"
                        >
                          АВТО
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>
                        Закуп: <strong className="text-zinc-200">{unitCost} ₽</strong> · Прод:{' '}
                        <strong className="text-emerald-400">{price} ₽</strong>
                      </span>
                      <span
                        className={
                          demandPct > 100
                            ? 'text-emerald-400'
                            : demandPct < 100
                            ? 'text-rose-400'
                            : 'text-zinc-400'
                        }
                      >
                        Спрос {demandPct}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={stock === 0 ? 'text-rose-400 font-semibold' : 'text-zinc-300'}>
                        Остаток: {stock} / {maxStock}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden mb-2">
                      <div
                        className={`h-full transition-all duration-300 ${
                          stock === 0
                            ? 'bg-rose-500'
                            : pct <= 25
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onQuickBuy(product.id, 5)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        <PackagePlus className="w-3 h-3" />
                        +5 ({unitCost * 5} ₽)
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickSell(product.id)}
                        className="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        Продать 1
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-3 flex flex-col">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
            <HardHat className="w-3.5 h-3.5 text-amber-400" />
            Последние события ({store.name})
          </h3>
          <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2.5 space-y-2 max-h-72 overflow-y-auto">
            {storeFeed.length === 0 ? (
              <div className="h-full min-h-36 flex flex-col items-center justify-center text-center text-xs text-zinc-500 px-3">
                <HardHat className="w-7 h-7 text-zinc-700 mb-2" />
                Покупателей пока нет. Закупите товары на полку и примите первую смену шахтёров.
              </div>
            ) : (
              storeFeed.map((entry) => {
                const isReject = entry.type === 'rejected_sale' || entry.type === 'rejected_supply';
                const isSale = entry.type === 'sale';
                return (
                  <div
                    key={entry.id}
                    className={`animate-pop-in rounded-md border p-2 text-xs flex items-start gap-2 ${
                      isReject
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        : isSale
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    }`}
                  >
                    {isReject ? (
                      <UserX className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    ) : isSale ? (
                      <UserCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <Truck className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug">
                        {entry.note}
                        {isSale ? ` (+${formatRub(entry.totalAmount)})` : ''}
                      </p>
                      <span className="text-[10px] opacity-65">
                        #{entry.seq} · День {entry.day}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
