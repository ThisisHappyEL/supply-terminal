import { describe, expect, it } from 'vitest';
import {
  buySupply,
  createInitialState,
  getEffectiveUnitCost,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateDays,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from '../gameEngine';
import { reconcileLedger } from '../reconcile';

function makeDeterministicRng(seed = 42): () => number {
  let x = seed;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

describe('Economic Engine & Accounting Invariants', () => {
  it('handles supply and sale correctly and keeps ledger balanced', () => {
    let state = createInitialState(1000);
    expect(state.stores['stvol-1'].cash).toBe(2500);

    // Закупаем 10 пайков по 80 ₽ = 800 ₽
    const supplyRes = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 });
    expect(supplyRes.ok).toBe(true);
    state = supplyRes.state;
    expect(state.stores['stvol-1'].cash).toBe(1700);
    expect(state.stores['stvol-1'].inventory.ration).toBe(10);

    // Продаём 3 пайка по 130 ₽ = 390 ₽
    const saleRes = sellToCustomer(state, 'stvol-1', 'ration', 3, { now: 1200 });
    expect(saleRes.ok).toBe(true);
    state = saleRes.state;
    expect(state.stores['stvol-1'].cash).toBe(2090);
    expect(state.stores['stvol-1'].inventory.ration).toBe(7);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.revenue).toBe(390);
    expect(report.totals.supplyExpenses).toBe(800);
    expect(report.totals.operatingProfit).toBe(-410);
  });

  it('prevents negative stock and negative cash on rejections', () => {
    let state = createInitialState(1000);

    // Продажа при нулевом остатке запрещена
    const badSale = sellToCustomer(state, 'stvol-1', 'ration', 1, { now: 1100 });
    expect(badSale.ok).toBe(false);
    expect(badSale.reason).toBe('out_of_stock');
    state = badSale.state;
    expect(state.stores['stvol-1'].inventory.ration).toBe(0);
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.ledger.at(-1)?.type).toBe('rejected_sale');

    // Покупка дороже кассы (10 кирок * 340 = 3400 > 2500) запрещена
    const badSupply = buySupply(state, 'stvol-1', 'pickaxe', 10, { now: 1200 });
    expect(badSupply.ok).toBe(false);
    expect(badSupply.reason).toBe('insufficient_funds');
    state = badSupply.state;
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.stores['stvol-1'].inventory.pickaxe).toBe(0);
    expect(state.ledger.at(-1)?.type).toBe('rejected_supply');

    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('separates owner withdrawals from store cash and operating expenses', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 }).state;
    state = sellToCustomer(state, 'stvol-1', 'ration', 5, { now: 1200 }).state;

    const withdrawRes = withdrawToOwner(state, 'stvol-1', 500, 1300);
    expect(withdrawRes.ok).toBe(true);
    state = withdrawRes.state;

    expect(state.stores['stvol-1'].cash).toBe(1850);
    expect(state.ownerCapital).toBe(500);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.ownerWithdrawn).toBe(500);
    expect(report.totals.supplyExpenses).toBe(800);
    expect(report.totals.revenue).toBe(650);
  });

  it('progresses from stall to store and network while preserving balanced transfers', () => {
    let state = createInitialState(1000);
    expect(upgradeStage(state).ok).toBe(false);

    // Закупаем 20 пайков (1600 ₽) и делаем 10 продаж по 2 пайка (2600 ₽ выручки)
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }

    const upg1 = upgradeStage(state);
    expect(upg1.ok).toBe(true);
    state = upg1.state;
    expect(state.stage).toBe('store');
    expect(reconcileLedger(state).isBalanced).toBe(true);

    // Закупаем и продаём спецовки (4 * 580 = 2320 ₽, продажа 4 * 870 = 3480 ₽)
    expect(state.stores['stvol-1'].cash).toBe(2500);
    for (let round = 0; round < 5; round += 1) {
      state = buySupply(state, 'stvol-1', 'suit', 4).state;
      for (let s = 0; s < 4; s += 1) {
        state = sellToCustomer(state, 'stvol-1', 'suit', 1).state;
      }
    }

    const reportBeforeNetwork = reconcileLedger(state);
    expect(reportBeforeNetwork.totals.revenue).toBeGreaterThanOrEqual(12000);
    expect(reportBeforeNetwork.totals.successfulOperations).toBeGreaterThanOrEqual(30);

    const upg2 = upgradeStage(state);
    expect(upg2.ok).toBe(true);
    state = upg2.state;
    expect(state.stage).toBe('network');
    expect(state.stores.horizon.unlocked).toBe(true);
    expect(state.stores.base.unlocked).toBe(true);
    expect(state.stores.horizon.cash).toBe(1000);
    expect(state.stores.base.cash).toBe(1000);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('triggers automation rule on low stock and logs rejection if cash is insufficient', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }
    state = upgradeStage(state).state;

    state = upsertAutomationRule(state, {
      storeId: 'stvol-1',
      productId: 'headlamp',
      enabled: true,
      threshold: 2,
      orderQty: 5,
    });

    // Закупаем 3 фонаря (540 ₽ -> касса 1960 ₽)
    state = buySupply(state, 'stvol-1', 'headlamp', 3).state;
    // Продаём 1 фонарь -> остаток 2 <= порога 2 -> срабатывает автозаказ 5 шт. (900 ₽)
    const saleRes = sellToCustomer(state, 'stvol-1', 'headlamp', 1);
    expect(saleRes.ok).toBe(true);
    expect(saleRes.autoTriggered).toBe(true);
    state = saleRes.state;

    expect(state.stores['stvol-1'].inventory.headlamp).toBe(7);
    expect(state.ledger.some((e) => e.type === 'auto_supply' && e.productId === 'headlamp')).toBe(true);

    // Ставим автозаказ на 10 шт. (1800 ₽) и оставляем в кассе 100 ₽ -> после продажи будет 1500 ₽ (< 1800 ₽)
    state = upsertAutomationRule(state, {
      storeId: 'stvol-1',
      productId: 'headlamp',
      enabled: true,
      threshold: 2,
      orderQty: 10,
    });
    state = withdrawToOwner(state, 'stvol-1', state.stores['stvol-1'].cash - 100).state;

    const saleWithReject = sellToCustomer(state, 'stvol-1', 'headlamp', 5);
    expect(saleWithReject.ok).toBe(true);
    expect(saleWithReject.autoRejected).toBe(true);
    state = saleWithReject.state;

    expect(state.stores['stvol-1'].cash).toBe(1500);
    const lastEntry = state.ledger.at(-1);
    expect(lastEntry?.type).toBe('rejected_supply');
    expect(lastEntry?.isAuto).toBe(true);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('adapts demand and supplier discount without mutating past ledger entries, and supports reset', () => {
    let state = createInitialState(1000);

    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    const pastSupplyEntry = state.ledger.find((e) => e.type === 'supply');
    expect(pastSupplyEntry?.unitPrice).toBe(80);
    expect(pastSupplyEntry?.totalAmount).toBe(1600);

    expect(state.adaptation.supplierDiscountPct.ration).toBe(3);
    expect(getEffectiveUnitCost(state, 'ration')).toBe(78);

    state = buySupply(state, 'stvol-1', 'ration', 1).state;
    expect(state.ledger.at(-1)?.unitPrice).toBe(78);
    expect(state.ledger.find((e) => e.id === pastSupplyEntry?.id)?.unitPrice).toBe(80);

    for (let i = 0; i < 3; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 1).state;
    }
    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(105);

    state = sellToCustomer(state, 'stvol-1', 'pickaxe', 1).state;
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(92);

    const cashBeforeReset = state.stores['stvol-1'].cash;
    const ledgerLengthBeforeReset = state.ledger.length;
    state = resetAdaptation(state);

    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(100);
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(100);
    expect(state.adaptation.supplierDiscountPct.ration).toBe(0);
    expect(state.adaptation.logs).toHaveLength(0);
    expect(state.stores['stvol-1'].cash).toBe(cashBeforeReset);
    expect(state.ledger).toHaveLength(ledgerLengthBeforeReset);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('maintains 100% ledger reconciliation across multi-day bulk simulation', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    state = buySupply(state, 'stvol-1', 'filter', 5).state;
    state = setProductPrice(state, 'stvol-1', 'ration', 140).state;

    const sim = simulateDays(state, 5, makeDeterministicRng(12345));
    state = sim.state;

    expect(state.day).toBe(6);
    expect(sim.summary.customersServed).toBe(30);
    expect(state.ledger.length).toBeGreaterThan(25);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });
});
