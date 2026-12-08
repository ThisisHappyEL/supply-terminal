import { PRODUCT_IDS, STORE_IDS } from './catalog';
import { GameState, ProductId, StoreId } from './types';

export interface StoreReconciliation {
  storeId: StoreId;
  actualCash: number;
  ledgerCash: number;
  cashMatches: boolean;
  revenue: number;
  supplyExpenses: number;
  expansionExpenses: number;
  ownerWithdrawn: number;
  stockMismatches: Array<{
    productId: ProductId;
    actual: number;
    ledger: number;
  }>;
  stockMatches: boolean;
}

export interface ReconciliationReport {
  isBalanced: boolean;
  storeChecks: Record<StoreId, StoreReconciliation>;
  totals: {
    initialCapital: number;
    revenue: number;
    supplyExpenses: number;
    expansionExpenses: number;
    operatingProfit: number;
    netBusinessResult: number;
    ownerWithdrawn: number;
    actualOwnerCapital: number;
    ownerMatches: boolean;
    totalNetworkCash: number;
    expectedNetworkCash: number;
    networkCashMatches: boolean;
    successfulOperations: number;
    salesCount: number;
    suppliesCount: number;
    autoSupplyCount: number;
    rejectedSalesCount: number;
    rejectedSupplyCount: number;
  };
}

export function reconcileLedger(state: GameState): ReconciliationReport {
  const ledgerCashByStore: Record<StoreId, number> = {
    'stvol-1': 0,
    horizon: 0,
    base: 0,
  };

  const storeStats: Record<
    StoreId,
    { revenue: number; supplyExpenses: number; expansionExpenses: number; ownerWithdrawn: number }
  > = {
    'stvol-1': { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
    horizon: { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
    base: { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
  };

  const emptyStock = (): Record<ProductId, number> =>
    PRODUCT_IDS.reduce((acc, id) => {
      acc[id] = 0;
      return acc;
    }, {} as Record<ProductId, number>);

  const ledgerStockByStore: Record<StoreId, Record<ProductId, number>> = {
    'stvol-1': emptyStock(),
    horizon: emptyStock(),
    base: emptyStock(),
  };

  let initialCapital = 0;
  let revenue = 0;
  let supplyExpenses = 0;
  let expansionExpenses = 0;
  let ownerWithdrawn = 0;
  let salesCount = 0;
  let suppliesCount = 0;
  let autoSupplyCount = 0;
  let rejectedSalesCount = 0;
  let rejectedSupplyCount = 0;

  for (const entry of state.ledger) {
    ledgerCashByStore[entry.storeId] += entry.cashDelta;

    if (entry.productId && entry.stockDelta !== 0) {
      ledgerStockByStore[entry.storeId][entry.productId] += entry.stockDelta;
    }

    switch (entry.type) {
      case 'initial_capital':
        initialCapital += entry.cashDelta;
        break;
      case 'sale':
        revenue += entry.totalAmount;
        storeStats[entry.storeId].revenue += entry.totalAmount;
        salesCount += 1;
        break;
      case 'supply':
        supplyExpenses += entry.totalAmount;
        storeStats[entry.storeId].supplyExpenses += entry.totalAmount;
        suppliesCount += 1;
        break;
      case 'auto_supply':
        supplyExpenses += entry.totalAmount;
        storeStats[entry.storeId].supplyExpenses += entry.totalAmount;
        suppliesCount += 1;
        autoSupplyCount += 1;
        break;
      case 'upgrade':
        expansionExpenses += entry.totalAmount;
        storeStats[entry.storeId].expansionExpenses += entry.totalAmount;
        break;
      case 'owner_withdrawal':
        ownerWithdrawn += entry.ownerDelta;
        storeStats[entry.storeId].ownerWithdrawn += entry.ownerDelta;
        break;
      case 'rejected_sale':
        rejectedSalesCount += 1;
        break;
      case 'rejected_supply':
        rejectedSupplyCount += 1;
        break;
      case 'transfer_out':
      case 'transfer_in':
        break;
    }
  }

  const storeChecks = {} as Record<StoreId, StoreReconciliation>;
  let allStoresMatch = true;
  let totalNetworkCash = 0;

  for (const storeId of STORE_IDS) {
    const store = state.stores[storeId];
    const ledgerCash = ledgerCashByStore[storeId];
    const cashMatches = store.cash === ledgerCash;
    totalNetworkCash += store.cash;

    const stockMismatches: StoreReconciliation['stockMismatches'] = [];
    for (const productId of PRODUCT_IDS) {
      const actual = store.inventory[productId];
      const ledger = ledgerStockByStore[storeId][productId];
      if (actual !== ledger) {
        stockMismatches.push({ productId, actual, ledger });
      }
    }

    const stockMatches = stockMismatches.length === 0;
    if (!cashMatches || !stockMatches) {
      allStoresMatch = false;
    }

    storeChecks[storeId] = {
      storeId,
      actualCash: store.cash,
      ledgerCash,
      cashMatches,
      revenue: storeStats[storeId].revenue,
      supplyExpenses: storeStats[storeId].supplyExpenses,
      expansionExpenses: storeStats[storeId].expansionExpenses,
      ownerWithdrawn: storeStats[storeId].ownerWithdrawn,
      stockMismatches,
      stockMatches,
    };
  }

  const operatingProfit = revenue - supplyExpenses;
  const netBusinessResult = revenue - supplyExpenses - expansionExpenses;
  const expectedNetworkCash = initialCapital + netBusinessResult - ownerWithdrawn;
  const networkCashMatches = totalNetworkCash === expectedNetworkCash;
  const ownerMatches = state.ownerCapital === ownerWithdrawn;

  return {
    isBalanced: allStoresMatch && networkCashMatches && ownerMatches,
    storeChecks,
    totals: {
      initialCapital,
      revenue,
      supplyExpenses,
      expansionExpenses,
      operatingProfit,
      netBusinessResult,
      ownerWithdrawn,
      actualOwnerCapital: state.ownerCapital,
      ownerMatches,
      totalNetworkCash,
      expectedNetworkCash,
      networkCashMatches,
      successfulOperations: salesCount + suppliesCount,
      salesCount,
      suppliesCount,
      autoSupplyCount,
      rejectedSalesCount,
      rejectedSupplyCount,
    },
  };
}
