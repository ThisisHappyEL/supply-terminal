import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Brain,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Lock,
  Package,
  Pickaxe,
  RotateCcw,
  Store,
  Wallet,
} from 'lucide-react';
import { AdaptationPanel } from './components/AdaptationPanel';
import { AutomationPanel } from './components/AutomationPanel';
import { formatRub } from './components/format';
import { InventoryPanel } from './components/InventoryPanel';
import { LedgerPanel } from './components/LedgerPanel';
import { ReconciliationModal, WithdrawModal } from './components/Modals';
import { ProgressionCard } from './components/ProgressionCard';
import { StoreScene } from './components/StoreScene';
import { STAGES, STORE_IDS } from './engine/catalog';
import {
  buySupply,
  deleteAutomationRule,
  pickWeightedProduct,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateCustomerWave,
  simulateDays,
  toggleAutomationRule,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from './engine/gameEngine';
import { reconcileLedger } from './engine/reconcile';
import { clearSavedGameState, loadGameState, saveGameState } from './engine/storage';
import { GameState, ProductId, StoreId } from './engine/types';

type ActiveTab = 'inventory' | 'ledger' | 'automation' | 'adaptation';

export default function App() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('inventory');
  const [banner, setBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [showReconcileModal, setShowReconcileModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [confirmResetGame, setConfirmResetGame] = useState(false);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const report = useMemo(() => reconcileLedger(state), [state]);
  const activeStore = state.stores[state.activeStoreId];
  const stageConfig = STAGES[state.stage];

  const notify = (ok: boolean, text: string) => {
    setBanner({ ok, text });
  };

  const handleSelectStore = (storeId: StoreId) => {
    if (!state.stores[storeId].unlocked) return;
    setState((prev) => ({ ...prev, activeStoreId: storeId }));
  };

  const handleBuy = (storeId: StoreId, productId: ProductId, qty: number) => {
    const res = buySupply(state, storeId, productId, qty);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleSell = (storeId: StoreId, productId: ProductId) => {
    const res = sellToCustomer(state, storeId, productId, 1);
    setState(res.state);
    if (res.autoTriggered) {
      notify(res.ok, `${res.message} · Сработал автозаказ поставщику!`);
    } else if (res.autoRejected) {
      notify(false, `${res.message} · Автозаказ отклонён из-за нехватки денег в кассе.`);
    } else {
      notify(res.ok, res.message);
    }
  };

  const handleServeOneCustomer = () => {
    const productId = pickWeightedProduct(state, state.activeStoreId);
    handleSell(state.activeStoreId, productId);
  };

  const handleSimulateDays = (days: number) => {
    const { state: next, summary } = simulateDays(state, days);
    setState(next);
    notify(
      true,
      `Прошло дней: +${summary.daysSimulated}. Продаж: ${summary.salesCount}, отказов (нет товара): ${summary.rejectedSalesCount}, автозаказов: ${summary.autoOrdersTriggered}, выручка: +${formatRub(summary.revenueGenerated)}.`
    );
  };

  const handleSimulateWave = (count: number) => {
    const { state: next, summary } = simulateCustomerWave(state, count);
    setState(next);
    notify(
      true,
      `Волна из ${summary.customersServed} покупателей: продаж ${summary.salesCount}, отказов ${summary.rejectedSalesCount}, автозаказов ${summary.autoOrdersTriggered}.`
    );
  };

  const handlePriceChange = (storeId: StoreId, productId: ProductId, price: number) => {
    const res = setProductPrice(state, storeId, productId, price);
    setState(res.state);
  };

  const handleWithdraw = (storeId: StoreId, amount: number) => {
    const res = withdrawToOwner(state, storeId, amount);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleUpgrade = () => {
    const res = upgradeStage(state);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleResetGame = () => {
    if (!confirmResetGame) {
      setConfirmResetGame(true);
      setTimeout(() => setConfirmResetGame(false), 3500);
      return;
    }
    const fresh = clearSavedGameState();
    setState(fresh);
    setConfirmResetGame(false);
    setBanner({ ok: true, text: 'Прогресс игры полностью сброшен к началу.' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-12">
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Pickaxe className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                    Терминал снабжения
                  </h1>
                  <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-amber-500 text-zinc-950">
                    {stageConfig.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700">
                    День {state.day}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 hidden sm:block">{stageConfig.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowWithdrawModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-violet-200 text-xs font-semibold cursor-pointer"
              >
                <Wallet className="w-3.5 h-3.5 text-violet-400" />
                Забрать прибыль себе
              </button>

              <button
                type="button"
                onClick={() => setShowReconcileModal(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  report.isBalanced
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                Сверка: {report.isBalanced ? 'OK' : 'Ошибка'}
              </button>

              <button
                type="button"
                onClick={handleResetGame}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  confirmResetGame
                    ? 'bg-rose-600 border-rose-500 text-white'
                    : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {confirmResetGame ? 'Нажмите ещё раз для сброса' : 'Новая игра'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса ({activeStore.name})</div>
              <div className="text-sm font-bold text-emerald-400">{formatRub(activeStore.cash)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса всей сети</div>
              <div className="text-sm font-bold text-zinc-100">
                {formatRub(report.totals.totalNetworkCash)}
              </div>
            </div>

            <div className="rounded-lg border border-violet-500/30 bg-violet-950/20 px-3 py-2">
              <div className="text-violet-300">Личный капитал игрока</div>
              <div className="text-sm font-bold text-violet-200">{formatRub(state.ownerCapital)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Выручка (продажи)</div>
              <div className="text-sm font-bold text-emerald-300">{formatRub(report.totals.revenue)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Расходы на закупки</div>
              <div className="text-sm font-bold text-sky-300">
                {formatRub(report.totals.supplyExpenses)}
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Операц. прибыль</div>
              <div
                className={`text-sm font-bold ${
                  report.totals.operatingProfit >= 0 ? 'text-amber-300' : 'text-rose-400'
                }`}
              >
                {formatRub(report.totals.operatingProfit)}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-5 space-y-5">
        {banner && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-medium flex items-center justify-between gap-3 ${
              banner.ok
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {banner.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
            >
              Скрыть
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {STORE_IDS.map((id) => {
            const store = state.stores[id];
            const isActive = state.activeStoreId === id;
            return (
              <button
                key={id}
                type="button"
                disabled={!store.unlocked}
                onClick={() => handleSelectStore(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                  !store.unlocked
                    ? 'border-zinc-800/80 bg-zinc-900/30 text-zinc-500 cursor-not-allowed'
                    : isActive
                    ? 'border-amber-500 bg-amber-500/15 text-amber-200 cursor-pointer'
                    : 'border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-300 cursor-pointer'
                }`}
              >
                {store.unlocked ? (
                  id === 'stvol-1' ? (
                    <Store className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Building2 className="w-4 h-4 text-sky-400" />
                  )
                ) : (
                  <Lock className="w-3.5 h-3.5 text-zinc-600" />
                )}
                <span>{store.name}</span>
                {store.unlocked ? (
                  <span className="text-emerald-400">{formatRub(store.cash)}</span>
                ) : (
                  <span className="text-[11px] text-zinc-600">Этап 3</span>
                )}
              </button>
            );
          })}
        </div>

        <StoreScene
          state={state}
          activeStoreId={state.activeStoreId}
          onQuickBuy={(productId, qty) => handleBuy(state.activeStoreId, productId, qty)}
          onQuickSell={(productId) => handleSell(state.activeStoreId, productId)}
          onServeOneCustomer={handleServeOneCustomer}
          onSimulateDays={handleSimulateDays}
          onSimulateWave={handleSimulateWave}
        />

        <ProgressionCard state={state} onUpgrade={handleUpgrade} />

        <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-2">
          {(
            [
              { id: 'inventory', label: 'Склад и цены', icon: Package },
              {
                id: 'ledger',
                label: `Журнал операций (${state.ledger.length})`,
                icon: ClipboardList,
              },
              {
                id: 'automation',
                label: `Автоматизация (${state.automationRules.filter((r) => r.enabled).length})`,
                icon: Bot,
              },
              {
                id: 'adaptation',
                label: `Адаптация (${state.adaptation.logs.length})`,
                icon: Brain,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'inventory' && (
          <InventoryPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onBuy={handleBuy}
            onSell={handleSell}
            onPriceChange={handlePriceChange}
          />
        )}

        {activeTab === 'ledger' && (
          <LedgerPanel
            state={state}
            report={report}
            onOpenReconciliation={() => setShowReconcileModal(true)}
          />
        )}

        {activeTab === 'automation' && (
          <AutomationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onUpsertRule={(rule) => {
              setState((prev) => upsertAutomationRule(prev, rule));
              notify(true, 'Правило автозаказа сохранено.');
            }}
            onToggleRule={(id) => setState((prev) => toggleAutomationRule(prev, id))}
            onDeleteRule={(id) => setState((prev) => deleteAutomationRule(prev, id))}
          />
        )}

        {activeTab === 'adaptation' && (
          <AdaptationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onResetAdaptation={() => {
              setState((prev) => resetAdaptation(prev));
              notify(
                true,
                'Параметры адаптации сброшены (100% спрос, 0% скидка). Деньги, остатки и журнал не изменены.'
              );
            }}
          />
        )}
      </main>

      <ReconciliationModal
        open={showReconcileModal}
        onClose={() => setShowReconcileModal(false)}
        report={report}
        state={state}
      />

      {showWithdrawModal && (
        <WithdrawModal
          open={showWithdrawModal}
          onClose={() => setShowWithdrawModal(false)}
          state={state}
          defaultStoreId={state.activeStoreId}
          onWithdraw={handleWithdraw}
        />
      )}
    </div>
  );
}
