import type { MenuDay, ProductLine } from "@/src/app/types/layout";

import { getMenuIndexForTripDay, getRepeats } from "@/src/app/utils/repeat";

type ShoppingRow = { name: string; total: number; unit?: string };

// Units are free text. Separate them without guessing conversions or package sizes.
export function shoppingRowKey(row: Pick<ShoppingRow, "name" | "unit">) {
  return JSON.stringify([row.name, row.unit]);
}

export type ShoppingSummary = {
  repeats: number[];
  /**
   * Для каждого дня поездки (индексация с 0): какой номер меню использовать.
   */
  menuIndexForTripDay: number[];
  totalsByName: ShoppingRow[];
};

export function calculateShoppingSummary({
  patternLength,
  menus,
  extraProducts,
}: {
  patternLength: number;
  menus: MenuDay[];
  extraProducts: ProductLine[];
}, people: number, days: number): ShoppingSummary {
  const repeats = getRepeats(days, patternLength);
  const menuIndexForTripDay = Array.from({ length: days }, (_, i) =>
    getMenuIndexForTripDay(i, patternLength),
  );

  const totals = new Map<string, ShoppingRow>();
  const add = (line: ProductLine, quantity: number) => {
    const name = line.name.trim();
    if (!name) return;
    const unit = line.unit?.trim() || undefined;
    const key = shoppingRowKey({ name, unit });
    const total = (totals.get(key)?.total ?? 0) + quantity;
    totals.set(key, { name, unit, total });
  };

  for (let menuIndex = 0; menuIndex < patternLength; menuIndex++) {
    const times = repeats[menuIndex] ?? 0;
    const menu = menus[menuIndex];
    if (!menu) continue;

    for (const meal of [menu.breakfast, menu.lunch, menu.dinner]) {
      for (const line of meal) add(line, line.perPerson * people * times);
    }
  }

  for (const extra of extraProducts) add(extra, extra.perPerson);

  const totalsByName = [...totals.values()].sort((a, b) => a.name.localeCompare(b.name));

  return { repeats, menuIndexForTripDay, totalsByName };
}
