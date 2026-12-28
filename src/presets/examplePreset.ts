import type {
  CustomLayout,
  LayoutPreset,
  Menus3,
  MenuDay,
  ProductLine,
} from '@/src/app/types/layout'
import { createEmptyMenuDay } from '@/src/app/utils/menu'
import type { Language } from '@/src/app/messages'

const names = {
  'Каша рисовая': 'Rice porridge',
  'Чай': 'Tea',
  'Сгущенка': 'Condensed milk',
  'Масло подсолнечное': 'Sunflower oil',
  'Сахар': 'Sugar',
  'Соль': 'Salt',
  'Борщ в пакетиках': 'Instant borscht',
  'Хлеб': 'Bread',
  'Компот': 'Fruit compote',
  'Сублимированный картофель': 'Freeze-dried potatoes',
  'Сублимированная морковка': 'Freeze-dried carrots',
  'Сублимированная свекла': 'Freeze-dried beets',
  'Сублимированная капуста': 'Freeze-dried cabbage',
  'Тушенка': 'Canned stew',
  'Майонез': 'Mayonnaise',
  'Томаты консервированные': 'Canned tomatoes',
  'Макароны': 'Pasta',
  'Колбаса': 'Sausage',
  'Сыр': 'Cheese',
  'Кетчуп': 'Ketchup',
  'Сублимированный перец': 'Freeze-dried peppers',
  'Бекон': 'Bacon',
  'Каша кукурузная': 'Corn porridge',
  'Солянка в пакетиках': 'Instant solyanka soup',
  'Булгур': 'Bulgur',
  'Каша овсяная': 'Oatmeal',
  'Рассольник в пакетиках': 'Instant pickle soup',
  'Гречка': 'Buckwheat',
}
const units = { кг: 'kg', пак: 'pack', бан: 'can' }

const menuDay = (
  d: Partial<MenuDay> & { breakfast: ProductLine[]; lunch: ProductLine[]; dinner: ProductLine[] },
): MenuDay => ({
  breakfast: d.breakfast,
  lunch: d.lunch,
  dinner: d.dinner,
})

function makeMenus(language: Language): Menus3 {
  const line = (
    id: string,
    name: keyof typeof names,
    perPerson: number,
    unit: keyof typeof units = 'кг',
  ): ProductLine => ({
    id,
    name: language === 'en' ? names[name] : name,
    perPerson,
    unit: language === 'en' ? units[unit] : unit,
  })

  return [
    // ДЕНЬ 1
    menuDay({
      breakfast: [
        line('ex_d1_b1', 'Каша рисовая', 0.06),
        line('ex_d1_b2', 'Чай', 1, 'пак'),
        line('ex_d1_b3', 'Сгущенка', 0.02),
        line('ex_d1_b4', 'Масло подсолнечное', 0.005),
        line('ex_d1_b5', 'Сахар', 0.005),
        line('ex_d1_b6', 'Соль', 0.005),
      ],
      lunch: [
        line('ex_d1_l1', 'Борщ в пакетиках', 2 / 6, 'пак'),
        line('ex_d1_l2', 'Хлеб', 0.05),
        line('ex_d1_l3', 'Компот', 0.15),
        line('ex_d1_l4', 'Сублимированный картофель', 0.015),
        line('ex_d1_l5', 'Сублимированная морковка', 0.005),
        line('ex_d1_l6', 'Сублимированная свекла', 0.005),
        line('ex_d1_l7', 'Сублимированная капуста', 0.005),
        line('ex_d1_l8', 'Тушенка', 0.1),
        line('ex_d1_l9', 'Майонез', 0.02),
        line('ex_d1_l10', 'Соль', 0.005),
        line('ex_d1_b11', 'Сахар', 0.01),
        line('ex_d1_l11', 'Томаты консервированные', 1 / 6, 'бан'),
      ],
      dinner: [
        line('ex_d1_di1', 'Макароны', 0.1),
        line('ex_d1_di2', 'Чай', 1, 'пак'),
        line('ex_d1_di3', 'Колбаса', 0.1),
        line('ex_d1_di4', 'Сыр', 0.1),
        line('ex_d1_di5', 'Кетчуп', 0.02),
        line('ex_d1_di6', 'Тушенка', 0.1),
        line('ex_d1_di7', 'Сублимированный перец', 0.01),
        line('ex_d1_di8', 'Масло подсолнечное', 0.01),
        line('ex_d1_di9', 'Сахар', 0.005),
        line('ex_d1_di10', 'Соль', 0.005),
        line('ex_d1_di11', 'Бекон', 0.05),
      ],
    }),
    // ДЕНЬ 2
    menuDay({
      breakfast: [
        line('ex_d2_b1', 'Каша кукурузная', 0.058),
        line('ex_d2_b2', 'Чай', 1, 'пак'),
        line('ex_d2_b3', 'Сгущенка', 0.02),
        line('ex_d2_b4', 'Масло подсолнечное', 0.005),
        line('ex_d2_b5', 'Сахар', 0.005),
        line('ex_d2_b6', 'Соль', 0.005),
      ],
      lunch: [
        line('ex_d2_l1', 'Солянка в пакетиках', 2 / 6, 'пак'),
        line('ex_d2_l2', 'Хлеб', 0.05),
        line('ex_d2_l3', 'Компот', 0.15),
        line('ex_d2_l4', 'Сублимированный картофель', 0.015),
        line('ex_d2_l5', 'Сублимированная морковка', 0.005),
        line('ex_d2_l6', 'Сублимированная капуста', 0.005),
        line('ex_d2_l7', 'Тушенка', 0.1),
        line('ex_d2_l8', 'Майонез', 0.02),
        line('ex_d2_l9', 'Соль', 0.005),
        line('ex_d2_b10', 'Сахар', 0.01),
        line('ex_d2_l11', 'Томаты консервированные', 1 / 6, 'бан'),
      ],
      dinner: [
        line('ex_d2_di1', 'Булгур', 0.06),
        line('ex_d2_di2', 'Чай', 1, 'пак'),
        line('ex_d2_di3', 'Колбаса', 0.1),
        line('ex_d2_di4', 'Сыр', 0.1),
        line('ex_d2_di5', 'Кетчуп', 0.02),
        line('ex_d2_di6', 'Тушенка', 0.1),
        line('ex_d2_di7', 'Сахар', 0.005),
        line('ex_d2_di8', 'Соль', 0.005),
      ],
    }),
    // ДЕНЬ 3
    menuDay({
      breakfast: [
        line('ex_d3_b1', 'Каша овсяная', 0.05),
        line('ex_d3_b2', 'Чай', 1, 'пак'),
        line('ex_d3_b3', 'Сгущенка', 0.02),
        line('ex_d3_b4', 'Масло подсолнечное', 0.005),
        line('ex_d3_b5', 'Сахар', 0.005),
        line('ex_d3_b6', 'Соль', 0.005),
      ],
      lunch: [
        line('ex_d3_l1', 'Рассольник в пакетиках', 2 / 6, 'пак'),
        line('ex_d3_l2', 'Хлеб', 0.05),
        line('ex_d3_l3', 'Компот', 0.15),
        line('ex_d3_l4', 'Сублимированный картофель', 0.015),
        line('ex_d3_l5', 'Сублимированная морковка', 0.005),
        line('ex_d3_l6', 'Сублимированная капуста', 0.005),
        line('ex_d3_l7', 'Тушенка', 0.1),
        line('ex_d3_l8', 'Майонез', 0.02),
        line('ex_d3_l9', 'Соль', 0.005),
        line('ex_d2_b10', 'Сахар', 0.01),
        line('ex_d3_l11', 'Томаты консервированные', 1 / 6, 'бан'),
      ],
      dinner: [
        line('ex_d3_di1', 'Гречка', 0.07),
        line('ex_d3_di2', 'Чай', 1, 'пак'),
        line('ex_d3_di3', 'Колбаса', 0.1),
        line('ex_d3_di4', 'Сыр', 0.1),
        line('ex_d3_di5', 'Кетчуп', 0.02),
        line('ex_d3_di6', 'Тушенка', 0.1),
        line('ex_d3_di7', 'Сахар', 0.005),
        line('ex_d3_di8', 'Соль', 0.005),
      ],
    }),
  ]
}

export const examplePreset: LayoutPreset = {
  slug: 'example',
  name: 'Пример: 3-дневная раскладка',
  patternLength: 3,
  menus: makeMenus('ru'),
}

export const englishPreset: LayoutPreset = {
  ...examplePreset,
  name: 'Sample 3-day meal plan',
  menus: makeMenus('en'),
}

export function sampleFor(language: Language) {
  return language === 'en' ? englishPreset : examplePreset
}

export function createEmptyCustom({
  slug,
  name,
  people,
  days,
}: {
  slug: string
  name: string
  people: number
  days: number
}): CustomLayout {
  return {
    slug,
    name,
    people,
    days,
    patternLength: 1,
    menus: [createEmptyMenuDay()],
    extraProducts: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}

export function clonePresetToCustom({
  slug,
  name,
  people,
  days,
}: {
  slug: string
  name: string
  people: number
  days: number
}, language: Language = 'ru'): CustomLayout {
  // Клонируем меню, но генерируем новые id строк для каждой строки,
  // чтобы редактирование в custom было независимым.
  const cloneLines = (lines: ProductLine[]) =>
    lines.map(l => ({
      ...l,
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random()}`,
    }))

  const cloneMenuDay = (d: MenuDay) => ({
    breakfast: cloneLines(d.breakfast),
    lunch: cloneLines(d.lunch),
    dinner: cloneLines(d.dinner),
  })

  const menusCloned = sampleFor(language).menus.map(cloneMenuDay)

  return {
    slug,
    name,
    people,
    days,
    patternLength: menusCloned.length,
    menus: menusCloned,
    extraProducts: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}
