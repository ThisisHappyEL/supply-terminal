import { LedgerEntryType } from '../engine/types';

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}

export function formatSignedRub(amount: number): string {
  if (amount > 0) return `+${amount.toLocaleString('ru-RU')} ₽`;
  if (amount < 0) return `${amount.toLocaleString('ru-RU')} ₽`;
  return '0 ₽';
}

export const LEDGER_TYPE_META: Record<
  LedgerEntryType,
  { label: string; badgeClass: string }
> = {
  initial_capital: {
    label: 'Стартовый капитал',
    badgeClass: 'bg-zinc-800 text-zinc-200 border-zinc-700',
  },
  supply: {
    label: 'Поставка',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  auto_supply: {
    label: 'Автозаказ',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  sale: {
    label: 'Продажа',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  rejected_sale: {
    label: 'Отказ (нет товара)',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  rejected_supply: {
    label: 'Отклонён (нет денег)',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/30',
  },
  owner_withdrawal: {
    label: 'Вывод владельцу',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  },
  upgrade: {
    label: 'Расширение',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
  },
  transfer_out: {
    label: 'Перевод в филиал',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
  transfer_in: {
    label: 'Получено от базы',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
};
