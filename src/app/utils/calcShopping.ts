import type { MenuDay, ProductLine } from "@/src/app/types/layout";

import { getMenuIndexForTripDay, getRepeats } from "@/src/app/utils/repeat";

type TotalsByName = Record<string, number>;
type UnitsByName = Record<string, string | undefined>;

function addToTotals(
  totals: TotalsByName,
  units: UnitsByName,
  productName: string,
  quantity: number,
  unit?: string,
) {
  totals[productName] = (totals[productName] ?? 0) + quantity;
  if (unit?.trim() && !units[productName]) {
    units[productName] = unit.trim();
  }
}

export type ShoppingSummary = {
  repeats: number[];
  /**
   * Для каждого дня поездки (индексация с 0): какой номер меню использовать.
   */
  menuIndexForTripDay: number[];
  totalsByName: Array<{ name: string; total: number; unit?: string }>;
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

  const totalsMap: TotalsByName = Object.create(null);
  const unitsMap: UnitsByName = Object.create(null);

  for (let menuIndex = 0; menuIndex < patternLength; menuIndex++) {
    const times = repeats[menuIndex] ?? 0;
    const menu = menus[menuIndex];
    if (!menu) continue;

    const addMeal = (lines: ProductLine[]) => {
      for (const line of lines) {
        if (!line.name.trim()) continue;
        addToTotals(totalsMap, unitsMap, line.name, line.perPerson * people * times, line.unit);
      }
    };

    addMeal(menu.breakfast);
    addMeal(menu.lunch);
    addMeal(menu.dinner);
  }

  for (const extra of extraProducts) {
    if (!extra.name.trim()) continue;
    addToTotals(totalsMap, unitsMap, extra.name, extra.perPerson, extra.unit);
  }

  const totalsByName = Object.entries(totalsMap)
    .map(([name, total]) => ({ name, total, unit: unitsMap[name] }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return { repeats, menuIndexForTripDay, totalsByName };
}

