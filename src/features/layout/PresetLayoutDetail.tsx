"use client";

import { Stack, Tabs } from "@mantine/core";
import type { LayoutPreset } from "@/src/app/types/layout";
import { calculateShoppingSummary } from "@/src/app/utils/calcShopping";
import {
  InstructionsButton,
  LayoutPageHeader,
  TripParamsCard,
} from "@/src/features/layout/LayoutPageBlocks";
import { LayoutTabs } from "@/src/features/layout/LayoutTabs";
import { MenuDayPanel } from "@/src/features/layout/ProductLinesSection";
import { ShoppingSummaryPanel } from "@/src/features/layout/ShoppingSummaryPanel";
import { menuTabValue } from "@/src/app/utils/menu";
import { useCallback, useMemo, useState } from "react";

export function PresetLayoutDetail({ preset }: { preset: LayoutPreset }) {
  const [people, setPeople] = useState(1);
  const [days, setDays] = useState(3);

  const summary = useMemo(
    () =>
      calculateShoppingSummary(
        {
          patternLength: preset.patternLength,
          menus: preset.menus,
          extraProducts: [],
        },
        people,
        days,
      ),
    [preset.menus, preset.patternLength, people, days],
  );

  const exportData = useMemo(
    () => ({
      name: preset.name,
      people,
      days,
      patternLength: preset.patternLength,
      menus: preset.menus,
      extraProducts: [],
    }),
    [preset.name, preset.menus, preset.patternLength, people, days],
  );

  const noopChangeMeal = useCallback(() => {}, []);

  return (
    <Stack gap="lg">
      <LayoutPageHeader
        title={preset.name}
        subtitle="Просмотр предустановленной раскладки. Продукты нельзя редактировать — только параметры поездки для расчёта."
        badge="Пресет"
        actions={<InstructionsButton />}
      />

      <TripParamsCard
        people={people}
        days={days}
        onPeopleChange={setPeople}
        onDaysChange={setDays}
      />

      <LayoutTabs menuCount={preset.patternLength}>
        {preset.menus.map((menu, menuIndex) => (
          <Tabs.Panel key={menuTabValue(menuIndex)} value={menuTabValue(menuIndex)} pt="md">
            <MenuDayPanel
              menuIndex={menuIndex}
              breakfast={menu.breakfast}
              lunch={menu.lunch}
              dinner={menu.dinner}
              people={people}
              isEditable={false}
              onChangeMeal={noopChangeMeal}
            />
          </Tabs.Panel>
        ))}

        <Tabs.Panel value="buy" pt="md">
          <ShoppingSummaryPanel
            summary={summary}
            people={people}
            days={days}
            exportData={exportData}
          />
        </Tabs.Panel>
      </LayoutTabs>
    </Stack>
  );
}
