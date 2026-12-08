export type StageId = 'stall' | 'store' | 'network';

export type StoreId = 'stvol-1' | 'horizon' | 'base';

export type ProductId =
  | 'ration'
  | 'headlamp'
  | 'filter'
  | 'pickaxe'
  | 'suit'
  | 'medkit'
  | 'battery'
  | 'scanner';

export type LedgerEntryType =
  | 'initial_capital'
  | 'supply'
  | 'auto_supply'
  | 'sale'
  | 'rejected_sale'
  | 'rejected_supply'
  | 'owner_withdrawal'
  | 'upgrade'
  | 'transfer_out'
  | 'transfer_in';

export interface ProductDefinition {
  id: ProductId;
  name: string;
  unit: string;
  category: string;
  baseCost: number;
  defaultPrice: number;
  unlockStage: StageId;
  baseDemandWeight: number;
  description: string;
}

export interface StageConfig {
  id: StageId;
  title: string;
  subtitle: string;
  maxStockPerProduct: number;
  nextStage: StageId | null;
  features: string[];
}

export interface UpgradeRequirements {
  targetStage: StageId;
  minOperations: number;
  minRevenue: number;
  cost: number;
  branchSeedCash?: number;
}

export interface StoreState {
  id: StoreId;
  name: string;
  sector: string;
  description: string;
  unlocked: boolean;
  cash: number;
  inventory: Record<ProductId, number>;
  prices: Record<ProductId, number>;
}

export interface LedgerEntry {
  id: string;
  seq: number;
  day: number;
  timestamp: number;
  type: LedgerEntryType;
  storeId: StoreId;
  relatedStoreId?: StoreId;
  productId?: ProductId;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  cashDelta: number;
  stockDelta: number;
  ownerDelta: number;
  balanceAfter: number;
  stockAfter?: number;
  note: string;
  isAuto?: boolean;
  automationRuleId?: string;
}

export interface AutomationRule {
  id: string;
  storeId: StoreId;
  productId: ProductId;
  enabled: boolean;
  threshold: number;
  orderQty: number;
}

export interface AdaptationLogEntry {
  id: string;
  seq: number;
  day: number;
  timestamp: number;
  storeId?: StoreId;
  productId: ProductId;
  metric: 'demand' | 'discount';
  oldValue: number;
  newValue: number;
  reason: string;
}

export interface AdaptationState {
  demandPercent: Record<StoreId, Record<ProductId, number>>;
  successStreak: Record<StoreId, Record<ProductId, number>>;
  purchasedUnits: Record<ProductId, number>;
  supplierDiscountPct: Record<ProductId, number>;
  logs: AdaptationLogEntry[];
}

export interface SimulationEvent {
  id: string;
  day: number;
  timestamp: number;
  storeId: StoreId;
  productId?: ProductId;
  kind: 'sale' | 'rejected_sale' | 'supply' | 'auto_supply' | 'rejected_supply' | 'upgrade';
  amount: number;
  quantity: number;
  message: string;
}

export interface GameState {
  version: number;
  stage: StageId;
  day: number;
  nextSeq: number;
  ownerCapital: number;
  activeStoreId: StoreId;
  stores: Record<StoreId, StoreState>;
  ledger: LedgerEntry[];
  automationRules: AutomationRule[];
  adaptation: AdaptationState;
  recentEvents: SimulationEvent[];
}

export interface ActionResult {
  state: GameState;
  ok: boolean;
  message: string;
  reason?:
    | 'insufficient_funds'
    | 'out_of_stock'
    | 'capacity_exceeded'
    | 'locked'
    | 'invalid_input'
    | 'requirements_not_met';
}

export interface SimulationSummary {
  daysSimulated: number;
  customersServed: number;
  salesCount: number;
  rejectedSalesCount: number;
  autoOrdersTriggered: number;
  autoOrdersRejected: number;
  revenueGenerated: number;
}
