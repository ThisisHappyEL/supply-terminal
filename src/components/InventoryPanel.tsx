import { useMemo, useState } from 'react';
import { PackagePlus, Search, ShoppingBag, Tag } from 'lucide-react';
import { getUnlockedProducts, STORE_IDS } from '../engine/catalog';
import { getEffectiveUnitCost, getMaxStockForStage } from '../engine/gameEngine';
import { GameState, ProductId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface InventoryPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onBuy: (storeId: StoreId, productId: ProductId, qty: number) => void;
  onSell: (storeId: StoreId, productId: ProductId) => void;
  onPriceChange: (storeId: StoreId, productId: ProductId, price: number) => void;
}

export function InventoryPanel({
  state,
  activeStoreId,
  onBuy,
  onSell,
  onPriceChange,
}: InventoryPanelProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'empty'>('all');
  const [scope, setScope] = useState<'active' | 'all'>('active');
  const [qtyInputs, setQtyInputs] = useState<Record<string, number>>({});

  const unlockedProducts = getUnlockedProducts(state.stage);
  const categories = useMemo(
    () => Array.from(new Set(unlockedProducts.map((p) => p.category))),
    [unlockedProducts]
  );
  const maxStock = getMaxStockForStage(state);

  const visibleStores = useMemo(() => {
    if (scope === 'active') return [state.stores[activeStoreId]];
    return STORE_IDS.filter((id) => state.stores[id].unlocked).map((id) => state.stores[id]);
  }, [scope, state.stores, activeStoreId]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list: Array<{ storeId: StoreId; productId: ProductId }> = [];

    for (const store of visibleStores) {
      for (const product of unlockedProducts) {
        if (categoryFilter !== 'all' && product.category !== categoryFilter) continue;
        if (
          q &&
          !product.name.toLowerCase().includes(q) &&
          !product.category.toLowerCase().includes(q) &&
          !store.name.toLowerCase().includes(q)
        ) {
          continue;
        }
        const stock = store.inventory[product.id];
        if (stockFilter === 'empty' && stock !== 0) continue;
        if (stockFilter === 'low' && stock > Math.ceil(maxStock * 0.25)) continue;

        list.push({ storeId: store.id, productId: product.id });
      }
    }
    return list;
  }, [visibleStores, unlockedProducts, categoryFilter, search, stockFilter, maxStock]);

  const getQty = (storeId: StoreId, productId: ProductId) =>
    qtyInputs[`${storeId}:${productId}`] ?? 5;

  const setQty = (storeId: StoreId, productId: ProductId, value: number) => {
    setQtyInputs((prev) => ({
      ...prev,
      [`${storeId}:${productId}`]: Math.max(1, Math.floor(value || 1)),
    }));
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100">Товары, цены и остатки</h3>
          <p className="text-xs text-zinc-400">
            Управляйте закупками, наценкой и остатками. Если в кассе не хватает денег, заказ отклоняется с записью причины без ухода в минус.
          </p>
        </div>

        {state.stage === 'network' && (
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-1 text-xs self-start">
            <button
              type="button"
              onClick={() => setScope('active')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                scope === 'active' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Текущий филиал
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                scope === 'all' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Все филиалы
            </button>
          </div>
        )}
      </div>

      {/* Фильтры */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск товара или категории..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все категории</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'empty')}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Любой остаток</option>
          <option value="low">Низкий остаток (&le; 25%)</option>
          <option value="empty">Пустая полка (0 ед.)</option>
        </select>
      </div>

      {/* Таблица товаров */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-3">Товар</th>
              {scope === 'all' && <th className="p-3">Филиал</th>}
              <th className="p-3 text-right">Закуп</th>
              <th className="p-3">Цена продажи</th>
              <th className="p-3 text-right">Маржа</th>
              <th className="p-3">Остаток</th>
              <th className="p-3 text-center">Спрос</th>
              <th className="p-3 text-right">Операции</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={scope === 'all' ? 8 : 7} className="p-6 text-center text-zinc-500">
                  По выбранным фильтрам товары не найдены.
                </td>
              </tr>
            ) : (
              rows.map(({ storeId, productId }) => {
                const store = state.stores[storeId];
                const product = unlockedProducts.find((p) => p.id === productId)!;
                const stock = store.inventory[productId];
                const unitCost = getEffectiveUnitCost(state, productId);
                const discount = state.adaptation.supplierDiscountPct[productId] ?? 0;
                const price = store.prices[productId];
                const margin = price - unitCost;
                const demandPct = state.adaptation.demandPercent[storeId][productId];
                const qty = getQty(storeId, productId);

                return (
                  <tr
                    key={`${storeId}-${productId}`}
                    className="border-b border-zinc-800/60 last:border-b-0 hover:bg-zinc-900/40"
                  >
                    <td className="p-3">
                      <div className="font-semibold text-zinc-100">{product.name}</div>
                      <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {product.category}
                      </div>
                    </td>

                    {scope === 'all' && (
                      <td className="p-3 text-zinc-300 font-medium">{store.name}</td>
                    )}

                    <td className="p-3 text-right whitespace-nowrap">
                      <span className="font-semibold text-zinc-200">{formatRub(unitCost)}</span>
                      {discount > 0 && (
                        <div className="text-[10px] text-emerald-400">-{discount}% опт</div>
                      )}
                    </td>

                    <td className="p-3">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onPriceChange(storeId, productId, Math.max(1, price - 10))}
                          className="px-1.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                        >
                          -10
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={price}
                          onChange={(e) =>
                            onPriceChange(storeId, productId, Math.max(1, Number(e.target.value) || 1))
                          }
                          className="w-16 rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-center text-zinc-100 font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => onPriceChange(storeId, productId, price + 10)}
                          className="px-1.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                        >
                          +10
                        </button>
                      </div>
                    </td>

                    <td className="p-3 text-right whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          margin > 0 ? 'text-emerald-400' : margin < 0 ? 'text-rose-400' : 'text-zinc-400'
                        }`}
                      >
                        {margin > 0 ? `+${formatRub(margin)}` : formatRub(margin)}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      <span
                        className={`font-bold ${
                          stock === 0
                            ? 'text-rose-400'
                            : stock <= Math.ceil(maxStock * 0.25)
                            ? 'text-amber-400'
                            : 'text-zinc-100'
                        }`}
                      >
                        {stock}
                      </span>{' '}
                      <span className="text-zinc-500">/ {maxStock}</span>
                    </td>

                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          demandPct > 100
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : demandPct < 100
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {demandPct}%
                      </span>
                    </td>

                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <input
                          type="number"
                          min={1}
                          max={maxStock}
                          value={qty}
                          onChange={(e) => setQty(storeId, productId, Number(e.target.value))}
                          className="w-12 rounded border border-zinc-700 bg-zinc-900 px-1.5 py-1 text-center text-zinc-100"
                        />
                        <button
                          type="button"
                          onClick={() => onBuy(storeId, productId, qty)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-semibold cursor-pointer"
                        >
                          <PackagePlus className="w-3.5 h-3.5" />
                          Закупить ({formatRub(unitCost * qty)})
                        </button>
                        <button
                          type="button"
                          onClick={() => onSell(storeId, productId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 font-semibold cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Продать 1
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
