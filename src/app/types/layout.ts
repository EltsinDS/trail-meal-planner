export type MealKey = "breakfast" | "lunch" | "dinner";

export type ProductLine = {
  /**
   * Внутренний id строки продукта для редактирования.
   * Не показываем пользователю и не даём менять.
   */
  id: string;
  name: string;
  perPerson: number;
  /** Единица измерения для отображения (кг, уп, бан и т.д.). На расчёт не влияет. */
  unit?: string;
};

export type MenuDay = {
  breakfast: ProductLine[];
  lunch: ProductLine[];
  dinner: ProductLine[];
};

export type PresetPatternLength = 3;
export type Menus3 = [MenuDay, MenuDay, MenuDay];

export type LayoutPreset = {
  slug: string;
  name: string;
  patternLength: PresetPatternLength;
  menus: Menus3;
};

export type CustomLayout = {
  slug: string;
  name: string;
  people: number;
  days: number;
  patternLength: number;
  menus: MenuDay[];
  /**
   * Доп. продукты на отдельной вкладке (закупка без умножения на дни).
   */
  extraProducts: ProductLine[];
  createdAt: number;
  updatedAt: number;
};
