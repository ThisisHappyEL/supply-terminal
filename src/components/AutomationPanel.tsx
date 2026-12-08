import { useEffect, useState } from 'react';
import { Bot, Lock, Plus, Power, Trash2 } from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STORE_IDS, STORES_META } from '../engine/catalog';
import { getEffectiveUnitCost } from '../engine/gameEngine';
import { AutomationRule, GameState, ProductId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface AutomationPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onUpsertRule: (rule: Omit<AutomationRule, 'id'>) => void;
  onToggleRule: (ruleId: string) => void;
  onDeleteRule: (ruleId: string) => void;
}

export function AutomationPanel({
  state,
  activeStoreId,
  onUpsertRule,
  onToggleRule,
  onDeleteRule,
}: AutomationPanelProps) {
  const [storeId, setStoreId] = useState<StoreId>(activeStoreId);
  const [productId, setProductId] = useState<ProductId>('ration');
  const [threshold, setThreshold] = useState(4);
  const [orderQty, setOrderQty] = useState(10);

  useEffect(() => {
    setStoreId(activeStoreId);
  }, [activeStoreId]);

  if (state.stage === 'stall') {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-8 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-xl bg-zinc-800 flex items-center justify-center text-amber-400">
          <Lock className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-zinc-100">
          Автоматизация откроется на этапе «Магазин сектора»
        </h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
          На этапе полевого ларька закупки выполняются вручную. После перехода на Этап 2 вы сможете настраивать правила автозаказа при снижении остатков ниже заданного порога.
        </p>
      </div>
    );
  }

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const unlockedProducts = getUnlockedProducts(state.stage);
  const effectiveStoreId = state.stores[storeId]?.unlocked ? storeId : activeStoreId;
  const autoHistory = [...state.ledger]
    .reverse()
    .filter((e) => e.type === 'auto_supply' || (e.type === 'rejected_supply' && e.isAuto))
    .slice(0, 10);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-5">
      <div>
        <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <Bot className="w-5 h-5 text-amber-400" />
          Правила автоматической закупки
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          После каждой продажи или попытки покупки при нехватке товара система проверяет остаток. Если остаток &le; порога и в кассе хватает денег — создаётся автозаказ. При нехватке средств автозаказ отклоняется с записью в журнал.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onUpsertRule({
            storeId: effectiveStoreId,
            productId,
            enabled: true,
            threshold: Math.max(0, threshold),
            orderQty: Math.max(1, orderQty),
          });
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 text-xs items-end"
      >
        <div>
          <label className="block text-zinc-400 mb-1">Магазин</label>
          <select
            value={effectiveStoreId}
            onChange={(e) => setStoreId(e.target.value as StoreId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedStores.map((id) => (
              <option key={id} value={id}>
                {STORES_META[id].name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Товар</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value as ProductId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Порог остатка (&le;)</label>
          <input
            type="number"
            min={0}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Заказать (шт.)</label>
          <input
            type="number"
            min={1}
            value={orderQty}
            onChange={(e) => setOrderQty(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Сохранить правило
        </button>
      </form>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Настроенные правила ({state.automationRules.length})
        </h4>
        {state.automationRules.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-4 text-center text-xs text-zinc-500">
            Правил пока нет. Создайте первое правило выше, например: «Тормозок, порог &le; 4, заказать 10 шт.».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.automationRules.map((rule) => {
              const product = PRODUCT_MAP[rule.productId];
              const store = state.stores[rule.storeId];
              const currentStock = store.inventory[rule.productId];
              const estCost = getEffectiveUnitCost(state, rule.productId) * rule.orderQty;
              const triggeredCount = state.ledger.filter(
                (e) => e.automationRuleId === rule.id && e.type === 'auto_supply'
              ).length;

              return (
                <div
                  key={rule.id}
                  className={`rounded-xl border p-3 text-xs flex items-center justify-between gap-3 ${
                    rule.enabled
                      ? 'border-amber-500/30 bg-amber-500/5'
                      : 'border-zinc-800 bg-zinc-950/60 opacity-70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold text-zinc-100">
                      {store.name} · {product.name}
                    </div>
                    <div className="text-zinc-300">
                      Если остаток &le; <strong>{rule.threshold}</strong> → заказать{' '}
                      <strong>{rule.orderQty} шт.</strong> (~{formatRub(estCost)})
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Сейчас на полке: <strong>{currentStock} шт.</strong> · Сработало раз:{' '}
                      <strong className="text-amber-300">{triggeredCount}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleRule(rule.id)}
                      title={rule.enabled ? 'Выключить' : 'Включить'}
                      className={`p-2 rounded-lg border cursor-pointer ${
                        rule.enabled
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRule(rule.id)}
                      title="Удалить правило"
                      className="p-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-rose-500/15 hover:text-rose-300 text-zinc-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Последние срабатывания автоматизации
        </h4>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 divide-y divide-zinc-800/70 text-xs">
          {autoHistory.length === 0 ? (
            <div className="p-4 text-zinc-500 text-center">
              Срабатываний пока не зафиксировано.
            </div>
          ) : (
            autoHistory.map((entry) => (
              <div key={entry.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className={`font-semibold ${
                      entry.type === 'auto_supply' ? 'text-amber-300' : 'text-rose-400'
                    }`}
                  >
                    {entry.type === 'auto_supply' ? 'Автопоставка' : 'Отказ автозаказа'}
                  </span>{' '}
                  <span className="text-zinc-300">
                    ({STORES_META[entry.storeId].name}, День {entry.day}): {entry.note}
                  </span>
                </div>
                <span className="text-zinc-400 font-mono">
                  {entry.type === 'auto_supply' ? `-${formatRub(entry.totalAmount)}` : '0 ₽'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
