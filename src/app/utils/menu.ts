import type { MenuDay } from "@/src/app/types/layout";

export function createEmptyMenuDay(): MenuDay {
  return {
    breakfast: [],
    lunch: [],
    dinner: [],
  };
}

export function menuTabValue(menuIndex: number) {
  return `menu-${menuIndex}`;
}

export function parseMenuTabIndex(tabValue: string): number | null {
  const match = /^menu-(\d+)$/.exec(tabValue);
  if (!match) return null;
  return Number(match[1]);
}

export function formatMenuRepeats(repeats: number[], label = "Меню") {
  return repeats.map((count, index) => `${label} ${index + 1} — ${count}×`).join(", ");
}
