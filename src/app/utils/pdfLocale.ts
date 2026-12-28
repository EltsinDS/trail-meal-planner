export type PdfLanguage = "ru" | "en";

export const pdfText = {
  ru: {
    meals: { breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин" },
    headers: ["Приём пищи", "Продукт", "На 1 чел.", "Ед.", "Итого"],
    summary: ["Продукт", "Ед.", "Итого"],
    heading: "Общий итог закупки",
    description: "Сумма всех продуктов на всю поездку",
    emptyDay: "Нет продуктов",
    emptyTrip: "Нет продуктов для расчёта",
    repetition: "Повторение меню",
    menu: "Меню",
    day: (n: number) => `Таблица ${n} — День ${n}`,
    trip: (p: number, d: number) => `${p} чел. · ${d} дн. · экспорт`,
  },
  en: {
    meals: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" },
    headers: ["Meal", "Product", "Per person", "Unit", "Total"],
    summary: ["Product", "Unit", "Total"],
    heading: "Shopping list",
    description: "Quantities for the entire trip",
    emptyDay: "No products",
    emptyTrip: "No products to calculate",
    repetition: "Menu repeats",
    menu: "Menu",
    day: (n: number) => `Table ${n} — Day ${n}`,
    trip: (p: number, d: number) =>
      `${p} ${p === 1 ? "person" : "people"} · ${d} ${d === 1 ? "day" : "days"} · exported`,
  },
};

export function pdfFormat(language: PdfLanguage, locale: string) {
  const formatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 3,
    useGrouping: false,
  });
  const quantity = (n: number, unit?: string) =>
    [formatter.format(n), unit?.trim()].filter(Boolean).join(" ");
  return {
    ...pdfText[language],
    quantity,
    date: new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };
}
