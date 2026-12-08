import { ProductDefinition, ProductId, StageConfig, StageId, StoreId, UpgradeRequirements } from './types';

export const PRODUCTS: ProductDefinition[] = [
  {
    id: 'ration',
    name: 'Тормозок (паёк)',
    unit: 'шт.',
    category: 'Провизия',
    baseCost: 80,
    defaultPrice: 130,
    unlockStage: 'stall',
    baseDemandWeight: 32,
    description: 'Горячий рацион смены для работы в забое.',
  },
  {
    id: 'headlamp',
    name: 'Налобный фонарь',
    unit: 'шт.',
    category: 'Освещение',
    baseCost: 180,
    defaultPrice: 280,
    unlockStage: 'stall',
    baseDemandWeight: 20,
    description: 'Пылевлагозащищённый светодиодный фонарь.',
  },
  {
    id: 'filter',
    name: 'Фильтр респиратора',
    unit: 'шт.',
    category: 'СИЗ',
    baseCost: 110,
    defaultPrice: 175,
    unlockStage: 'stall',
    baseDemandWeight: 26,
    description: 'Сменный картридж от угольной и породной пыли.',
  },
  {
    id: 'pickaxe',
    name: 'Усиленная кирка',
    unit: 'шт.',
    category: 'Инструмент',
    baseCost: 340,
    defaultPrice: 510,
    unlockStage: 'stall',
    baseDemandWeight: 12,
    description: 'Кованый инструмент для плотных рудных жил.',
  },
  {
    id: 'suit',
    name: 'Защитная спецовка',
    unit: 'компл.',
    category: 'СИЗ',
    baseCost: 580,
    defaultPrice: 870,
    unlockStage: 'store',
    baseDemandWeight: 10,
    description: 'Усиленный комбинезон со светоотражающими вставками.',
  },
  {
    id: 'medkit',
    name: 'Шахтёрская аптечка',
    unit: 'шт.',
    category: 'Медицина',
    baseCost: 230,
    defaultPrice: 360,
    unlockStage: 'store',
    baseDemandWeight: 15,
    description: 'Индивидуальный комплект первой помощи.',
  },
  {
    id: 'battery',
    name: 'Кристалл-батарея',
    unit: 'шт.',
    category: 'Энергия',
    baseCost: 900,
    defaultPrice: 1380,
    unlockStage: 'network',
    baseDemandWeight: 8,
    description: 'Ёмкий энергоблок для бурового оборудования.',
  },
  {
    id: 'scanner',
    name: 'Газоанализатор',
    unit: 'шт.',
    category: 'Приборы',
    baseCost: 1350,
    defaultPrice: 2050,
    unlockStage: 'network',
    baseDemandWeight: 6,
    description: 'Карманный датчик метана и угарного газа.',
  },
];

export const PRODUCT_IDS: ProductId[] = PRODUCTS.map((p) => p.id);

export const PRODUCT_MAP: Record<ProductId, ProductDefinition> = PRODUCTS.reduce(
  (acc, product) => {
    acc[product.id] = product;
    return acc;
  },
  {} as Record<ProductId, ProductDefinition>
);

export const STORE_IDS: StoreId[] = ['stvol-1', 'horizon', 'base'];

export const STORES_META: Record<
  StoreId,
  { id: StoreId; name: string; sector: string; description: string }
> = {
  'stvol-1': {
    id: 'stvol-1',
    name: 'Ствол №1',
    sector: 'Верхний ярус',
    description: 'Главная точка у подъёмника первой шахты.',
  },
  horizon: {
    id: 'horizon',
    name: 'Глубокий горизонт',
    sector: 'Уровень -420 м',
    description: 'Подземный пункт выдачи снаряжения у дальнего забоя.',
  },
  base: {
    id: 'base',
    name: 'База снабжения',
    sector: 'Транспортный узел',
    description: 'Крупный терминал на перекрёстке грузовых веток.',
  },
};

export const STAGE_ORDER: StageId[] = ['stall', 'store', 'network'];

export const STAGES: Record<StageId, StageConfig> = {
  stall: {
    id: 'stall',
    title: 'Полевой ларёк',
    subtitle: 'Этап 1 · Ручное управление базовой точкой',
    maxStockPerProduct: 25,
    nextStage: 'store',
    features: [
      '1 торговая точка («Ствол №1»)',
      '4 базовых товара первой необходимости',
      'Вместимость полок: до 25 ед. на позицию',
    ],
  },
  store: {
    id: 'store',
    title: 'Магазин сектора',
    subtitle: 'Этап 2 · Расширение склада и автоматизация',
    maxStockPerProduct: 60,
    nextStage: 'network',
    features: [
      'Доступны правила автозаказа при низком остатке',
      '+2 новых товара: спецовка и аптечка',
      'Вместимость полок увеличена до 60 ед. на позицию',
    ],
  },
  network: {
    id: 'network',
    title: 'Торговая сеть',
    subtitle: 'Этап 3 · Многофилиальное снабжение экспедиции',
    maxStockPerProduct: 120,
    nextStage: null,
    features: [
      'Открываются филиалы «Глубокий горизонт» и «База снабжения»',
      '+2 высокомаржинальных товара: батарея и газоанализатор',
      'Вместимость полок увеличена до 120 ед. на позицию',
    ],
  },
};

export const UPGRADE_REQUIREMENTS: Record<'store' | 'network', UpgradeRequirements> = {
  store: {
    targetStage: 'store',
    minOperations: 10,
    minRevenue: 2500,
    cost: 1000,
  },
  network: {
    targetStage: 'network',
    minOperations: 30,
    minRevenue: 12000,
    cost: 4500, // 2500 ₽ — плата за расширение + по 1000 ₽ стартовой кассы в 2 новых филиала
    branchSeedCash: 1000,
  },
};

export function isProductUnlockedAtStage(productId: ProductId, stage: StageId): boolean {
  const productStage = PRODUCT_MAP[productId].unlockStage;
  return STAGE_ORDER.indexOf(stage) >= STAGE_ORDER.indexOf(productStage);
}

export function getUnlockedProducts(stage: StageId): ProductDefinition[] {
  return PRODUCTS.filter((p) => isProductUnlockedAtStage(p.id, stage));
}
