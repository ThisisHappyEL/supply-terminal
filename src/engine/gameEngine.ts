import {
  getUnlockedProducts,
  isProductUnlockedAtStage,
  PRODUCT_IDS,
  PRODUCT_MAP,
  STAGES,
  STORE_IDS,
  STORES_META,
  UPGRADE_REQUIREMENTS,
} from './catalog';
import { reconcileLedger } from './reconcile';
import {
  ActionResult,
  AdaptationLogEntry,
  AutomationRule,
  GameState,
  LedgerEntry,
  ProductId,
  SimulationEvent,
  SimulationSummary,
  StoreId,
  StoreState,
} from './types';

export const INITIAL_STORE_CASH = 2500;
const MAX_RECENT_EVENTS = 16;

function createEmptyInventory(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {} as Record<ProductId, number>);
}

function createDefaultPrices(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, id) => {
    acc[id] = PRODUCT_MAP[id].defaultPrice;
    return acc;
  }, {} as Record<ProductId, number>);
}

function createDemandMatrix(value: number): Record<StoreId, Record<ProductId, number>> {
  return STORE_IDS.reduce((acc, storeId) => {
    acc[storeId] = PRODUCT_IDS.reduce((pAcc, productId) => {
      pAcc[productId] = value;
      return pAcc;
    }, {} as Record<ProductId, number>);
    return acc;
  }, {} as Record<StoreId, Record<ProductId, number>>);
}

function createZeroProductMap(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, productId) => {
    acc[productId] = 0;
    return acc;
  }, {} as Record<ProductId, number>);
}

export function createInitialState(now = Date.now()): GameState {
  const stores = STORE_IDS.reduce((acc, storeId) => {
    const meta = STORES_META[storeId];
    acc[storeId] = {
      id: storeId,
      name: meta.name,
      sector: meta.sector,
      description: meta.description,
      unlocked: storeId === 'stvol-1',
      cash: storeId === 'stvol-1' ? INITIAL_STORE_CASH : 0,
      inventory: createEmptyInventory(),
      prices: createDefaultPrices(),
    };
    return acc;
  }, {} as Record<StoreId, StoreState>);

  const initialEntry: LedgerEntry = {
    id: 'op-1',
    seq: 1,
    day: 1,
    timestamp: now,
    type: 'initial_capital',
    storeId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: INITIAL_STORE_CASH,
    cashDelta: INITIAL_STORE_CASH,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: INITIAL_STORE_CASH,
    note: 'Стартовый бюджет полевого ларька «Ствол №1»',
  };

  return {
    version: 1,
    stage: 'stall',
    day: 1,
    nextSeq: 2,
    ownerCapital: 0,
    activeStoreId: 'stvol-1',
    stores,
    ledger: [initialEntry],
    automationRules: [],
    adaptation: {
      demandPercent: createDemandMatrix(100),
      successStreak: createDemandMatrix(0),
      purchasedUnits: createZeroProductMap(),
      supplierDiscountPct: createZeroProductMap(),
      logs: [],
    },
    recentEvents: [],
  };
}

function pushEvent(events: SimulationEvent[], event: SimulationEvent): SimulationEvent[] {
  return [event, ...events].slice(0, MAX_RECENT_EVENTS);
}

export function getEffectiveUnitCost(state: GameState, productId: ProductId): number {
  const baseCost = PRODUCT_MAP[productId].baseCost;
  const discountPct = state.adaptation.supplierDiscountPct[productId] ?? 0;
  return Math.max(1, Math.round((baseCost * (100 - discountPct)) / 100));
}

export function getMaxStockForStage(state: GameState): number {
  return STAGES[state.stage].maxStockPerProduct;
}

export function buySupply(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawQty: number,
  options?: { isAuto?: boolean; ruleId?: string; now?: number }
): ActionResult {
  const quantity = Math.floor(rawQty);
  const now = options?.now ?? Date.now();
  const isAuto = Boolean(options?.isAuto);
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал ещё не открыт.' };
  }
  if (!isProductUnlockedAtStage(productId, state.stage)) {
    return { state, ok: false, reason: 'locked', message: 'Товар недоступен на текущем этапе.' };
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Укажите количество больше нуля.' };
  }

  const maxStock = getMaxStockForStage(state);
  const currentStock = store.inventory[productId];
  if (currentStock + quantity > maxStock) {
    return {
      state,
      ok: false,
      reason: 'capacity_exceeded',
      message: `Недостаточно места на полке: максимум ${maxStock} ед., свободно ${Math.max(0, maxStock - currentStock)} ед.`,
    };
  }

  const unitCost = getEffectiveUnitCost(state, productId);
  const totalCost = unitCost * quantity;
  const product = PRODUCT_MAP[productId];

  if (store.cash < totalCost) {
    const seq = state.nextSeq;
    const rejectNote = isAuto
      ? `Автозаказ отклонён: нужно ${totalCost} ₽, в кассе ${store.cash} ₽`
      : `Заказ отклонён: не хватает ${totalCost - store.cash} ₽ (в кассе ${store.cash} ₽)`;

    const rejectedEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'rejected_supply',
      storeId,
      productId,
      quantity,
      unitPrice: unitCost,
      totalAmount: totalCost,
      cashDelta: 0,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: store.cash,
      stockAfter: currentStock,
      note: rejectNote,
      isAuto,
      automationRuleId: options?.ruleId,
    };

    const nextState: GameState = {
      ...state,
      nextSeq: seq + 1,
      ledger: [...state.ledger, rejectedEntry],
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        kind: 'rejected_supply',
        amount: totalCost,
        quantity,
        message: `${store.name}: ${rejectNote}`,
      }),
    };

    return { state: nextState, ok: false, reason: 'insufficient_funds', message: rejectNote };
  }

  const newCash = store.cash - totalCost;
  const newStock = currentStock + quantity;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: isAuto ? 'auto_supply' : 'supply',
    storeId,
    productId,
    quantity,
    unitPrice: unitCost,
    totalAmount: totalCost,
    cashDelta: -totalCost,
    stockDelta: quantity,
    ownerDelta: 0,
    balanceAfter: newCash,
    stockAfter: newStock,
    note: isAuto
      ? `Автозаказ: ${product.name} × ${quantity} по правилу`
      : `Поставка: ${product.name} × ${quantity}`,
    isAuto,
    automationRuleId: options?.ruleId,
  };

  // Адаптация скидки поставщика (влияет только на будущие закупки)
  const prevPurchased = state.adaptation.purchasedUnits[productId] ?? 0;
  const nextPurchased = prevPurchased + quantity;
  const prevDiscount = state.adaptation.supplierDiscountPct[productId] ?? 0;
  const calculatedDiscount = Math.min(15, Math.floor(nextPurchased / 20) * 3);
  let nextLogs = state.adaptation.logs;
  let nextSeq = seq + 1;

  if (calculatedDiscount > prevDiscount) {
    const adaptLog: AdaptationLogEntry = {
      id: `ad-${nextSeq}`,
      seq: nextSeq,
      day: state.day,
      timestamp: now,
      productId,
      metric: 'discount',
      oldValue: prevDiscount,
      newValue: calculatedDiscount,
      reason: `Накоплено ${nextPurchased} ед. закупок по позиции «${product.name}» — поставщик дал оптовую скидку`,
    };
    nextLogs = [adaptLog, ...nextLogs];
    nextSeq += 1;
  }

  const nextState: GameState = {
    ...state,
    nextSeq,
    stores: {
      ...state.stores,
      [storeId]: {
        ...store,
        cash: newCash,
        inventory: {
          ...store.inventory,
          [productId]: newStock,
        },
      },
    },
    ledger: [...state.ledger, entry],
    adaptation: {
      ...state.adaptation,
      purchasedUnits: {
        ...state.adaptation.purchasedUnits,
        [productId]: nextPurchased,
      },
      supplierDiscountPct: {
        ...state.adaptation.supplierDiscountPct,
        [productId]: calculatedDiscount,
      },
      logs: nextLogs,
    },
    recentEvents: pushEvent(state.recentEvents, {
      id: `ev-${seq}`,
      day: state.day,
      timestamp: now,
      storeId,
      productId,
      kind: isAuto ? 'auto_supply' : 'supply',
      amount: totalCost,
      quantity,
      message: `${store.name}: ${isAuto ? 'автопоставка' : 'поставка'} «${product.name}» +${quantity} шт. (-${totalCost} ₽)`,
    }),
  };

  return {
    state: nextState,
    ok: true,
    message: isAuto
      ? `Автозаказ: привезено ${quantity} шт. «${product.name}» за ${totalCost} ₽`
      : `Принята поставка: ${quantity} шт. «${product.name}» за ${totalCost} ₽`,
  };
}

function evaluateAutomationForProduct(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  now: number
): { state: GameState; triggered: boolean; rejected: boolean } {
  if (state.stage === 'stall') {
    return { state, triggered: false, rejected: false };
  }

  const rule = state.automationRules.find(
    (r) => r.enabled && r.storeId === storeId && r.productId === productId
  );
  if (!rule) {
    return { state, triggered: false, rejected: false };
  }

  const store = state.stores[storeId];
  const currentStock = store.inventory[productId];
  if (currentStock > rule.threshold) {
    return { state, triggered: false, rejected: false };
  }

  const maxStock = getMaxStockForStage(state);
  const availableSpace = Math.max(0, maxStock - currentStock);
  const qtyToOrder = Math.min(rule.orderQty, availableSpace);
  if (qtyToOrder <= 0) {
    return { state, triggered: false, rejected: false };
  }

  const res = buySupply(state, storeId, productId, qtyToOrder, {
    isAuto: true,
    ruleId: rule.id,
    now,
  });

  return {
    state: res.state,
    triggered: res.ok,
    rejected: !res.ok && res.reason === 'insufficient_funds',
  };
}

export function sellToCustomer(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawQty = 1,
  options?: { now?: number; skipAutomation?: boolean }
): ActionResult & { autoTriggered?: boolean; autoRejected?: boolean } {
  const quantity = Math.floor(rawQty);
  const now = options?.now ?? Date.now();
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал ещё не открыт.' };
  }
  if (!isProductUnlockedAtStage(productId, state.stage)) {
    return { state, ok: false, reason: 'locked', message: 'Товар недоступен на текущем этапе.' };
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Некорректное количество.' };
  }

  const currentStock = store.inventory[productId];
  const unitPrice = store.prices[productId];
  const product = PRODUCT_MAP[productId];

  if (currentStock < quantity) {
    const seq = state.nextSeq;
    const rejectNote = `Отказ покупателю: нет «${product.name}» (запрос ${quantity}, остаток ${currentStock})`;

    const rejectedEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'rejected_sale',
      storeId,
      productId,
      quantity,
      unitPrice,
      totalAmount: 0,
      cashDelta: 0,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: store.cash,
      stockAfter: currentStock,
      note: rejectNote,
    };

    const prevDemand = state.adaptation.demandPercent[storeId][productId];
    const nextDemand = Math.max(50, prevDemand - 8);
    let nextSeq = seq + 1;
    let nextLogs = state.adaptation.logs;

    if (nextDemand !== prevDemand) {
      const adaptLog: AdaptationLogEntry = {
        id: `ad-${nextSeq}`,
        seq: nextSeq,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        metric: 'demand',
        oldValue: prevDemand,
        newValue: nextDemand,
        reason: `Пустая полка (${store.name}): отказ покупателю по позиции «${product.name}» снизил спрос`,
      };
      nextLogs = [adaptLog, ...nextLogs];
      nextSeq += 1;
    }

    let nextState: GameState = {
      ...state,
      nextSeq,
      ledger: [...state.ledger, rejectedEntry],
      adaptation: {
        ...state.adaptation,
        demandPercent: {
          ...state.adaptation.demandPercent,
          [storeId]: {
            ...state.adaptation.demandPercent[storeId],
            [productId]: nextDemand,
          },
        },
        successStreak: {
          ...state.adaptation.successStreak,
          [storeId]: {
            ...state.adaptation.successStreak[storeId],
            [productId]: 0,
          },
        },
        logs: nextLogs,
      },
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        kind: 'rejected_sale',
        amount: 0,
        quantity,
        message: `${store.name}: шахтёр ушёл без «${product.name}» (нет на полке)`,
      }),
    };

    let autoTriggered = false;
    let autoRejected = false;
    if (!options?.skipAutomation) {
      const autoRes = evaluateAutomationForProduct(nextState, storeId, productId, now + 1);
      nextState = autoRes.state;
      autoTriggered = autoRes.triggered;
      autoRejected = autoRes.rejected;
    }

    return {
      state: nextState,
      ok: false,
      reason: 'out_of_stock',
      message: rejectNote,
      autoTriggered,
      autoRejected,
    };
  }

  const totalAmount = unitPrice * quantity;
  const newCash = store.cash + totalAmount;
  const newStock = currentStock - quantity;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'sale',
    storeId,
    productId,
    quantity,
    unitPrice,
    totalAmount,
    cashDelta: totalAmount,
    stockDelta: -quantity,
    ownerDelta: 0,
    balanceAfter: newCash,
    stockAfter: newStock,
    note: `Продажа: ${product.name} × ${quantity}`,
  };

  const prevStreak = state.adaptation.successStreak[storeId][productId];
  const nextStreakRaw = prevStreak + 1;
  const prevDemand = state.adaptation.demandPercent[storeId][productId];
  let nextDemand = prevDemand;
  let finalStreak = nextStreakRaw;
  let nextSeq = seq + 1;
  let nextLogs = state.adaptation.logs;

  if (nextStreakRaw >= 3) {
    finalStreak = 0;
    const boosted = Math.min(160, prevDemand + 5);
    if (boosted !== prevDemand) {
      nextDemand = boosted;
      const adaptLog: AdaptationLogEntry = {
        id: `ad-${nextSeq}`,
        seq: nextSeq,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        metric: 'demand',
        oldValue: prevDemand,
        newValue: nextDemand,
        reason: `Серия из 3 стабильных продаж «${product.name}» (${store.name}) укрепила спрос`,
      };
      nextLogs = [adaptLog, ...nextLogs];
      nextSeq += 1;
    }
  }

  let nextState: GameState = {
    ...state,
    nextSeq,
    stores: {
      ...state.stores,
      [storeId]: {
        ...store,
        cash: newCash,
        inventory: {
          ...store.inventory,
          [productId]: newStock,
        },
      },
    },
    ledger: [...state.ledger, entry],
    adaptation: {
      ...state.adaptation,
      demandPercent: {
        ...state.adaptation.demandPercent,
        [storeId]: {
          ...state.adaptation.demandPercent[storeId],
          [productId]: nextDemand,
        },
      },
      successStreak: {
        ...state.adaptation.successStreak,
        [storeId]: {
          ...state.adaptation.successStreak[storeId],
          [productId]: finalStreak,
        },
      },
      logs: nextLogs,
    },
    recentEvents: pushEvent(state.recentEvents, {
      id: `ev-${seq}`,
      day: state.day,
      timestamp: now,
      storeId,
      productId,
      kind: 'sale',
      amount: totalAmount,
      quantity,
      message: `${store.name}: продано «${product.name}» × ${quantity} (+${totalAmount} ₽)`,
    }),
  };

  let autoTriggered = false;
  let autoRejected = false;
  if (!options?.skipAutomation) {
    const autoRes = evaluateAutomationForProduct(nextState, storeId, productId, now + 1);
    nextState = autoRes.state;
    autoTriggered = autoRes.triggered;
    autoRejected = autoRes.rejected;
  }

  return {
    state: nextState,
    ok: true,
    message: `Продано ${quantity} шт. «${product.name}» за ${totalAmount} ₽`,
    autoTriggered,
    autoRejected,
  };
}

export function setProductPrice(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawPrice: number
): ActionResult {
  const price = Math.floor(rawPrice);
  const store = state.stores[storeId];
  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал не открыт.' };
  }
  if (!Number.isFinite(price) || price < 1) {
    return { state, ok: false, reason: 'invalid_input', message: 'Цена должна быть не ниже 1 ₽.' };
  }

  return {
    state: {
      ...state,
      stores: {
        ...state.stores,
        [storeId]: {
          ...store,
          prices: {
            ...store.prices,
            [productId]: price,
          },
        },
      },
    },
    ok: true,
    message: `Цена «${PRODUCT_MAP[productId].name}» в точке «${store.name}» установлена: ${price} ₽`,
  };
}

export function withdrawToOwner(
  state: GameState,
  storeId: StoreId,
  rawAmount: number,
  now = Date.now()
): ActionResult {
  const amount = Math.floor(rawAmount);
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал не открыт.' };
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Сумма вывода должна быть больше нуля.' };
  }
  if (store.cash < amount) {
    return {
      state,
      ok: false,
      reason: 'insufficient_funds',
      message: `В кассе точки «${store.name}» только ${store.cash} ₽.`,
    };
  }

  const newCash = store.cash - amount;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'owner_withdrawal',
    storeId,
    quantity: 0,
    unitPrice: 0,
    totalAmount: amount,
    cashDelta: -amount,
    stockDelta: 0,
    ownerDelta: amount,
    balanceAfter: newCash,
    note: `Вывод средств владельцу из кассы «${store.name}»`,
  };

  return {
    state: {
      ...state,
      nextSeq: seq + 1,
      ownerCapital: state.ownerCapital + amount,
      stores: {
        ...state.stores,
        [storeId]: {
          ...store,
          cash: newCash,
        },
      },
      ledger: [...state.ledger, entry],
    },
    ok: true,
    message: `Выведено ${amount} ₽ на личный счёт владельца`,
  };
}

export function getUpgradeStatus(state: GameState): {
  canUpgrade: boolean;
  nextStage: 'store' | 'network' | null;
  requirements: (typeof UPGRADE_REQUIREMENTS)['store'] | null;
  currentOperations: number;
  currentRevenue: number;
  primaryCash: number;
} {
  if (state.stage === 'network') {
    return {
      canUpgrade: false,
      nextStage: null,
      requirements: null,
      currentOperations: 0,
      currentRevenue: 0,
      primaryCash: state.stores['stvol-1'].cash,
    };
  }

  const nextStage = state.stage === 'stall' ? 'store' : 'network';
  const req = UPGRADE_REQUIREMENTS[nextStage];
  const report = reconcileLedger(state);
  const currentOperations = report.totals.successfulOperations;
  const currentRevenue = report.totals.revenue;
  const primaryCash = state.stores['stvol-1'].cash;

  const canUpgrade =
    currentOperations >= req.minOperations &&
    currentRevenue >= req.minRevenue &&
    primaryCash >= req.cost;

  return {
    canUpgrade,
    nextStage,
    requirements: req,
    currentOperations,
    currentRevenue,
    primaryCash,
  };
}

export function upgradeStage(state: GameState, now = Date.now()): ActionResult {
  const status = getUpgradeStatus(state);
  if (!status.nextStage || !status.requirements) {
    return { state, ok: false, reason: 'invalid_input', message: 'Достигнут максимальный этап развития.' };
  }

  const req = status.requirements;
  if (status.currentOperations < req.minOperations || status.currentRevenue < req.minRevenue) {
    return {
      state,
      ok: false,
      reason: 'requirements_not_met',
      message: 'Условия по обороту или операциям ещё не выполнены.',
    };
  }
  if (status.primaryCash < req.cost) {
    return {
      state,
      ok: false,
      reason: 'insufficient_funds',
      message: `В кассе «Ствол №1» недостаточно средств: нужно ${req.cost} ₽.`,
    };
  }

  const mainStore = state.stores['stvol-1'];
  let seq = state.nextSeq;

  if (status.nextStage === 'store') {
    const newCash = mainStore.cash - req.cost;
    const upgradeEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'upgrade',
      storeId: 'stvol-1',
      quantity: 0,
      unitPrice: 0,
      totalAmount: req.cost,
      cashDelta: -req.cost,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: newCash,
      note: 'Расширение бизнеса: Полевой ларёк → Магазин сектора',
    };

    return {
      state: {
        ...state,
        stage: 'store',
        nextSeq: seq + 1,
        stores: {
          ...state.stores,
          'stvol-1': {
            ...mainStore,
            cash: newCash,
          },
        },
        ledger: [...state.ledger, upgradeEntry],
        recentEvents: pushEvent(state.recentEvents, {
          id: `ev-${seq}`,
          day: state.day,
          timestamp: now,
          storeId: 'stvol-1',
          kind: 'upgrade',
          amount: req.cost,
          quantity: 0,
          message: 'Бизнес вырос до «Магазина сектора»! Открыта автоматизация.',
        }),
      },
      ok: true,
      message: 'Поздравляем! Открыт «Магазин сектора».',
    };
  }

  // Переход store -> network:
  // 2500 ₽ — плата за расширение инфраструктуры, и по 1000 ₽ переводится в 2 новых филиала
  const seedCash = req.branchSeedCash ?? 1000;
  const expansionFee = req.cost - seedCash * 2;
  const newMainCashAfterFee = mainStore.cash - expansionFee;

  const feeEntry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'upgrade',
    storeId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: expansionFee,
    cashDelta: -expansionFee,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: newMainCashAfterFee,
    note: 'Расширение бизнеса: создание торговой сети',
  };
  seq += 1;

  const mainCashAfterH = newMainCashAfterFee - seedCash;
  const tOutH: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_out',
    storeId: 'stvol-1',
    relatedStoreId: 'horizon',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: -seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: mainCashAfterH,
    note: 'Выделение стартовой кассы филиалу «Глубокий горизонт»',
  };
  seq += 1;

  const tInH: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_in',
    storeId: 'horizon',
    relatedStoreId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: seedCash,
    note: 'Получена стартовая касса от «Ствол №1»',
  };
  seq += 1;

  const mainCashAfterB = mainCashAfterH - seedCash;
  const tOutB: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_out',
    storeId: 'stvol-1',
    relatedStoreId: 'base',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: -seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: mainCashAfterB,
    note: 'Выделение стартовой кассы филиалу «База снабжения»',
  };
  seq += 1;

  const tInB: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_in',
    storeId: 'base',
    relatedStoreId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: seedCash,
    note: 'Получена стартовая касса от «Ствол №1»',
  };
  seq += 1;

  return {
    state: {
      ...state,
      stage: 'network',
      nextSeq: seq,
      stores: {
        'stvol-1': {
          ...mainStore,
          cash: mainCashAfterB,
        },
        horizon: {
          ...state.stores.horizon,
          unlocked: true,
          cash: seedCash,
        },
        base: {
          ...state.stores.base,
          unlocked: true,
          cash: seedCash,
        },
      },
      ledger: [...state.ledger, feeEntry, tOutH, tInH, tOutB, tInB],
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId: 'stvol-1',
        kind: 'upgrade',
        amount: req.cost,
        quantity: 0,
        message: 'Открыта «Торговая сеть»! Запущены филиалы «Глубокий горизонт» и «База снабжения».',
      }),
    },
    ok: true,
    message: 'Поздравляем! Вы управляете полноценной торговой сетью.',
  };
}

export function upsertAutomationRule(
  state: GameState,
  input: Omit<AutomationRule, 'id'> & { id?: string }
): GameState {
  const threshold = Math.max(0, Math.floor(input.threshold));
  const orderQty = Math.max(1, Math.floor(input.orderQty));

  const existingIdx = state.automationRules.findIndex(
    (r) =>
      (input.id && r.id === input.id) ||
      (r.storeId === input.storeId && r.productId === input.productId)
  );

  if (existingIdx >= 0) {
    const updated = [...state.automationRules];
    updated[existingIdx] = {
      ...updated[existingIdx],
      enabled: input.enabled,
      threshold,
      orderQty,
    };
    return { ...state, automationRules: updated };
  }

  const newRule: AutomationRule = {
    id: `rule-${state.nextSeq}-${input.storeId}-${input.productId}`,
    storeId: input.storeId,
    productId: input.productId,
    enabled: input.enabled,
    threshold,
    orderQty,
  };

  return {
    ...state,
    nextSeq: state.nextSeq + 1,
    automationRules: [...state.automationRules, newRule],
  };
}

export function toggleAutomationRule(state: GameState, ruleId: string): GameState {
  return {
    ...state,
    automationRules: state.automationRules.map((r) =>
      r.id === ruleId ? { ...r, enabled: !r.enabled } : r
    ),
  };
}

export function deleteAutomationRule(state: GameState, ruleId: string): GameState {
  return {
    ...state,
    automationRules: state.automationRules.filter((r) => r.id !== ruleId),
  };
}

export function resetAdaptation(state: GameState): GameState {
  return {
    ...state,
    adaptation: {
      demandPercent: createDemandMatrix(100),
      successStreak: createDemandMatrix(0),
      purchasedUnits: createZeroProductMap(),
      supplierDiscountPct: createZeroProductMap(),
      logs: [],
    },
  };
}

export function pickWeightedProduct(
  state: GameState,
  storeId: StoreId,
  rng: () => number = Math.random
): ProductId {
  const unlocked = getUnlockedProducts(state.stage);
  const store = state.stores[storeId];

  const weights = unlocked.map((product) => {
    const demandPct = state.adaptation.demandPercent[storeId][product.id] ?? 100;
    const price = store.prices[product.id];
    const priceRatio = product.defaultPrice / Math.max(1, price);
    const priceFactor = price <= product.defaultPrice ? Math.min(1.25, priceRatio) : Math.max(0.2, priceRatio);
    return Math.max(1, product.baseDemandWeight * (demandPct / 100) * priceFactor);
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let roll = rng() * totalWeight;

  for (let i = 0; i < unlocked.length; i += 1) {
    roll -= weights[i];
    if (roll <= 0) {
      return unlocked[i].id;
    }
  }
  return unlocked[unlocked.length - 1].id;
}

export function simulateCustomerWave(
  state: GameState,
  customerCount: number,
  options?: { storeId?: StoreId; advanceDays?: number; rng?: () => number; now?: number }
): { state: GameState; summary: SimulationSummary } {
  const rng = options?.rng ?? Math.random;
  const baseNow = options?.now ?? Date.now();
  const daysToAdvance = Math.max(0, Math.floor(options?.advanceDays ?? 0));

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const targetStores =
    options?.storeId && state.stores[options.storeId]?.unlocked ? [options.storeId] : unlockedStores;

  let currentState = state;
  let salesCount = 0;
  let rejectedSalesCount = 0;
  let autoOrdersTriggered = 0;
  let autoOrdersRejected = 0;
  let revenueGenerated = 0;

  for (let i = 0; i < customerCount; i += 1) {
    const storeId = targetStores[i % targetStores.length];
    const productId = pickWeightedProduct(currentState, storeId, rng);
    const qty = productId === 'ration' || productId === 'filter' ? (rng() < 0.25 ? 2 : 1) : 1;

    const beforeCash = currentState.stores[storeId].cash;
    const res = sellToCustomer(currentState, storeId, productId, qty, {
      now: baseNow + i * 2,
    });
    currentState = res.state;

    if (res.ok) {
      salesCount += 1;
      // Доход от самой продажи без учёта возможного последующего автозаказа
      const lastSale = [...currentState.ledger]
        .reverse()
        .find((e) => e.type === 'sale' && e.storeId === storeId);
      revenueGenerated += lastSale ? lastSale.totalAmount : currentState.stores[storeId].cash - beforeCash;
    } else if (res.reason === 'out_of_stock') {
      rejectedSalesCount += 1;
    }

    if (res.autoTriggered) autoOrdersTriggered += 1;
    if (res.autoRejected) autoOrdersRejected += 1;
  }

  if (daysToAdvance > 0) {
    currentState = {
      ...currentState,
      day: currentState.day + daysToAdvance,
    };
  }

  return {
    state: currentState,
    summary: {
      daysSimulated: daysToAdvance,
      customersServed: customerCount,
      salesCount,
      rejectedSalesCount,
      autoOrdersTriggered,
      autoOrdersRejected,
      revenueGenerated,
    },
  };
}

export function simulateDays(
  state: GameState,
  days: number,
  rng: () => number = Math.random
): { state: GameState; summary: SimulationSummary } {
  const safeDays = Math.max(1, Math.floor(days));
  const unlockedStoresCount = STORE_IDS.filter((id) => state.stores[id].unlocked).length;
  const customersPerDayPerStore = state.stage === 'stall' ? 6 : state.stage === 'store' ? 8 : 9;

  let currentState = state;
  const totals: SimulationSummary = {
    daysSimulated: safeDays,
    customersServed: 0,
    salesCount: 0,
    rejectedSalesCount: 0,
    autoOrdersTriggered: 0,
    autoOrdersRejected: 0,
    revenueGenerated: 0,
  };

  for (let d = 0; d < safeDays; d += 1) {
    const waveSize = customersPerDayPerStore * unlockedStoresCount;
    const { state: nextState, summary } = simulateCustomerWave(currentState, waveSize, {
      advanceDays: 1,
      rng,
    });
    currentState = nextState;
    totals.customersServed += summary.customersServed;
    totals.salesCount += summary.salesCount;
    totals.rejectedSalesCount += summary.rejectedSalesCount;
    totals.autoOrdersTriggered += summary.autoOrdersTriggered;
    totals.autoOrdersRejected += summary.autoOrdersRejected;
    totals.revenueGenerated += summary.revenueGenerated;
  }

  return { state: currentState, summary: totals };
}
