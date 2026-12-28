"use client";

import { Button, Group, Modal, Stack, Tabs, Text, TextInput } from "@mantine/core";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import type { CustomLayout, MealKey, MenuDay, ProductLine } from "@/src/app/types/layout";
import { useIsMobile } from "@/src/app/hooks/useBreakpoint";
import { calculateShoppingSummary } from "@/src/app/utils/calcShopping";
import { createEmptyMenuDay, menuTabValue, parseMenuTabIndex } from "@/src/app/utils/menu";
import {
  InstructionsButton,
  LayoutPageHeader,
  TripParamsCard,
} from "@/src/features/layout/LayoutPageBlocks";
import { LayoutTabs } from "@/src/features/layout/LayoutTabs";
import { MenuDayPanel, ProductLinesSection } from "@/src/features/layout/ProductLinesSection";
import { ShoppingSummaryPanel } from "@/src/features/layout/ShoppingSummaryPanel";

function updateMenuDay(menus: MenuDay[], index: number, meal: MealKey, next: ProductLine[]) {
  return menus.map((item, itemIndex) =>
    itemIndex === index ? { ...item, [meal]: next } : item,
  );
}

function LayoutNameInput({
  name,
  onCommit,
}: {
  name: string;
  onCommit: (name: string) => void;
}) {
  const [draft, setDraft] = useState(name);

  useEffect(() => {
    setDraft(name);
  }, [name]);

  const commit = () => {
    const nextName = draft.trim() || "Новая раскладка";
    setDraft(nextName);
    if (nextName !== name) {
      onCommit(nextName);
    }
  };

  return (
    <TextInput
      label="Название раскладки"
      description="Новый адрес страницы применится после выхода из поля"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        }
      }}
    />
  );
}

const MenuTabPanel = memo(function MenuTabPanel({
  menuIndex,
  menu,
  people,
  onSetMenuLines,
}: {
  menuIndex: number;
  menu: MenuDay;
  people: number;
  onSetMenuLines: (menuIndex: number, meal: MealKey, lines: ProductLine[]) => void;
}) {
  const handleChangeMeal = useCallback(
    (meal: MealKey, lines: ProductLine[]) => onSetMenuLines(menuIndex, meal, lines),
    [menuIndex, onSetMenuLines],
  );

  return (
    <MenuDayPanel
      menuIndex={menuIndex}
      breakfast={menu.breakfast}
      lunch={menu.lunch}
      dinner={menu.dinner}
      people={people}
      isEditable
      onChangeMeal={handleChangeMeal}
    />
  );
});

export function CustomLayoutDetail({
  layout,
  onLayoutChange,
  resolveSlug,
}: {
  layout: CustomLayout;
  onLayoutChange: (next: CustomLayout, prevSlug: string) => void;
  resolveSlug: (name: string) => string;
}) {
  const [activeTab, setActiveTab] = useState(menuTabValue(0));
  const [menuIndexToDelete, setMenuIndexToDelete] = useState<number | null>(null);
  const isMobile = useIsMobile();

  const summary = useMemo(
    () => calculateShoppingSummary(layout, layout.people, layout.days),
    [layout],
  );

  const exportData = useMemo(
    () => ({
      name: layout.name,
      people: layout.people,
      days: layout.days,
      patternLength: layout.patternLength,
      menus: layout.menus,
      extraProducts: layout.extraProducts,
    }),
    [
      layout.name,
      layout.people,
      layout.days,
      layout.patternLength,
      layout.menus,
      layout.extraProducts,
    ],
  );

  const update = useCallback(
    (patch: Partial<CustomLayout>) =>
      onLayoutChange({ ...layout, ...patch, updatedAt: Date.now() }, layout.slug),
    [layout, onLayoutChange],
  );

  const setMenuLines = useCallback(
    (menuIndex: number, meal: MealKey, nextLines: ProductLine[]) => {
      const menus = updateMenuDay(layout.menus, menuIndex, meal, nextLines);
      update({ menus, patternLength: menus.length });
    },
    [layout.menus, update],
  );

  const addMenu = useCallback(() => {
    const menus = [...layout.menus, createEmptyMenuDay()];
    update({ menus, patternLength: menus.length });
    setActiveTab(menuTabValue(menus.length - 1));
  }, [layout.menus, update]);

  const removeMenu = useCallback(
    (menuIndex: number) => {
      if (layout.menus.length <= 1) return;

      const menus = layout.menus.filter((_, index) => index !== menuIndex);
      update({ menus, patternLength: menus.length });

      setActiveTab((currentTab) => {
        const currentIndex = parseMenuTabIndex(currentTab);
        if (currentIndex === null) return currentTab;

        if (currentIndex === menuIndex) {
          return menuTabValue(Math.min(menuIndex, menus.length - 1));
        }

        if (currentIndex > menuIndex) {
          return menuTabValue(currentIndex - 1);
        }

        return currentTab;
      });
    },
    [layout.menus, update],
  );

  const confirmRemoveMenu = useCallback(() => {
    if (menuIndexToDelete === null) return;
    removeMenu(menuIndexToDelete);
    setMenuIndexToDelete(null);
  }, [menuIndexToDelete, removeMenu]);

  const handlePeopleChange = useCallback((people: number) => update({ people }), [update]);
  const handleDaysChange = useCallback((days: number) => update({ days }), [update]);
  const handleExtraProductsChange = useCallback(
    (extraProducts: ProductLine[]) => update({ extraProducts }),
    [update],
  );
  const handleNameCommit = useCallback(
    (nextName: string) => update({ name: nextName, slug: resolveSlug(nextName) }),
    [resolveSlug, update],
  );

  return (
    <Stack gap="lg">
      <LayoutPageHeader
        title={layout.name}
        subtitle="Редактируйте меню, доп. продукты и параметры поездки. Текстовые поля сохраняются при выходе из поля."
        badge="Своя раскладка"
        actions={<InstructionsButton />}
        nameInput={<LayoutNameInput name={layout.name} onCommit={handleNameCommit} />}
      />

      <TripParamsCard
        people={layout.people}
        days={layout.days}
        onPeopleChange={handlePeopleChange}
        onDaysChange={handleDaysChange}
      />

      <LayoutTabs
        menuCount={layout.menus.length}
        showExtraProductsTab
        onAddMenu={addMenu}
        onRemoveMenu={setMenuIndexToDelete}
        value={activeTab}
        onChange={setActiveTab}
      >
        {layout.menus.map((menu, menuIndex) => (
          <Tabs.Panel key={menuTabValue(menuIndex)} value={menuTabValue(menuIndex)} pt="md">
            <MenuTabPanel
              menuIndex={menuIndex}
              menu={menu}
              people={layout.people}
              onSetMenuLines={setMenuLines}
            />
          </Tabs.Panel>
        ))}

        <Tabs.Panel value="extra" pt="md">
          <ProductLinesSection
            title="Доп. продукты"
            lines={layout.extraProducts}
            people={layout.people}
            isEditable
            quantityMode="absolute"
            quantityLabel="Количество"
            onChangeLines={handleExtraProductsChange}
          />
        </Tabs.Panel>

        <Tabs.Panel value="buy" pt="md">
          <ShoppingSummaryPanel
            summary={summary}
            people={layout.people}
            days={layout.days}
            exportData={exportData}
          />
        </Tabs.Panel>
      </LayoutTabs>

      <Modal
        opened={menuIndexToDelete !== null}
        onClose={() => setMenuIndexToDelete(null)}
        title="Удалить меню?"
        centered={!isMobile}
        fullScreen={isMobile}
        size={isMobile ? "100%" : "sm"}
      >
        <Stack gap="md">
          <Text size="sm">
            {menuIndexToDelete !== null
              ? `Меню ${menuIndexToDelete + 1} и все продукты в нём будут удалены без возможности восстановления.`
              : null}
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button variant="default" onClick={() => setMenuIndexToDelete(null)}>
              Отмена
            </Button>
            <Button color="red" onClick={confirmRemoveMenu}>
              Удалить
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}
