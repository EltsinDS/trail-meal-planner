"use client";

import {
  Badge,
  Box,
  Button,
  List,
  Modal,
  NumberInput,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconBook } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useIsDesktop, useIsMobile } from "@/src/app/hooks/useBreakpoint";

type TripParamsProps = {
  people: number;
  days: number;
  onPeopleChange?: (value: number) => void;
  onDaysChange?: (value: number) => void;
  peopleReadOnly?: boolean;
  daysReadOnly?: boolean;
};

export function TripParamsCard({
  people,
  days,
  onPeopleChange,
  onDaysChange,
  peopleReadOnly = false,
  daysReadOnly = false,
}: TripParamsProps) {
  return (
    <Paper withBorder radius="md" p={{ base: "sm", sm: "md" }} shadow="xs">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        <NumberInput
          inputMode="numeric"
          label="Количество человек"
          description="Умножается на норму каждого продукта"
          min={1}
          step={1}
          value={people}
          readOnly={peopleReadOnly}
          disabled={peopleReadOnly}
          onChange={(v) => onPeopleChange?.(typeof v === "number" ? v : people)}
        />
        <NumberInput
          inputMode="numeric"
          label="Количество дней"
          description="Определяет, сколько раз повторится меню"
          min={1}
          max={90}
          step={1}
          value={days}
          readOnly={daysReadOnly}
          disabled={daysReadOnly}
          onChange={(v) => onDaysChange?.(typeof v === "number" ? v : days)}
        />
      </SimpleGrid>
    </Paper>
  );
}

type LayoutPageHeaderProps = {
  title: string;
  subtitle: string;
  badge?: string;
  nameInput?: ReactNode;
  actions?: ReactNode;
};

export function LayoutPageHeader({
  title,
  subtitle,
  badge,
  nameInput,
  actions,
}: LayoutPageHeaderProps) {
  return (
    <Stack gap="sm">
      <Stack gap="sm">
        <div>
          {badge ? (
            <Badge variant="light" color="teal" mb="xs">
              {badge}
            </Badge>
          ) : null}
          <Title order={3} hiddenFrom="sm">
            {title}
          </Title>
          <Title order={2} visibleFrom="sm">
            {title}
          </Title>
          <Text c="dimmed" size="sm" maw={{ base: undefined, sm: 640 }}>
            {subtitle}
          </Text>
        </div>
        {actions ? <Box w={{ base: "100%", sm: "auto" }}>{actions}</Box> : null}
      </Stack>
      {nameInput}
    </Stack>
  );
}

function InstructionsContent() {
  return (
    <Stack gap="md">
      <div>
        <Text fw={600} mb="xs">
          Что такое раскладка
        </Text>
        <Text size="sm">
          Раскладка — это меню на 3 дня (завтрак, обед, ужин), которое повторяется по кругу на всю
          поездку. День 1 → меню 1, день 2 → меню 2, день 3 → меню 3, день 4 → снова меню 1 и так
          далее.
        </Text>
      </div>

      <div>
        <Text fw={600} mb="xs">
          Как создать свою раскладку
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Перейдите на вкладку «Своя раскладка» и нажмите «Создать из предустановленной» или
            «Создать пустую».
          </List.Item>
          <List.Item>
            Укажите название, количество человек и дней. Название можно изменить позже — адрес
            страницы обновится автоматически.
          </List.Item>
          <List.Item>
            «Из предустановленной» копирует пример с 3 меню. «Пустая» создаёт одно пустое меню —
            продукты и дополнительные меню добавляете сами.
          </List.Item>
          <List.Item>
            Все свои раскладки сохраняются в браузере (localStorage) и доступны в списке на вкладке
            «Своя раскладка».
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          Как добавлять и редактировать продукты
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Вкладки «Меню 1», «Меню 2» и т.д. содержат завтрак, обед и ужин. В своей раскладке
            можно добавить меню кнопкой «+» рядом с вкладками.
          </List.Item>
          <List.Item>
            Нажмите «Добавить», чтобы создать новую строку. Укажите название и количество на 1
            человека.
          </List.Item>
          <List.Item>
            Кнопка с корзиной удаляет строку. Даже если удалить все продукты, таблицы останутся —
            можно снова добавить позиции.
          </List.Item>
          <List.Item>
            Указывайте единицу измерения одинаково во всех меню. Например, для риса везде пишите
            «г», если хотите получить итог в граммах.
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          Как считается закупка
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Итог по продукту из меню = количество на 1 человека × число людей × число повторов
            соответствующего меню за поездку.
          </List.Item>
          <List.Item>
            На вкладке «Закупка» складываются количества с одинаковым названием и единицей измерения.
            Килограммы, граммы, упаковки и строки без единицы показываются отдельно.
          </List.Item>
          <List.Item>
            Доп. продукты (только в своих раскладках, вкладка «Доп.» перед «Закупка») — разовая
            закупка: количество без умножения на дни; учитываются в общей закупке на вкладке
            «Закупка».
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          Предустановленная раскладка
        </Text>
        <Text size="sm">
          На вкладке «Предустановленная» можно посмотреть пример и посчитать закупку, меняя только
          количество людей и дней. Продукты в пресете нельзя редактировать — для этого создайте свою
          копию.
        </Text>
      </div>
    </Stack>
  );
}

export function InstructionsButton({ size = "sm" }: { size?: "xs" | "sm" | "md" }) {
  const [opened, setOpened] = useState(false);
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();

  return (
    <>
      <Button
        variant="light"
        size={size}
        fullWidth={isMobile}
        leftSection={<IconBook size={16} />}
        onClick={() => setOpened(true)}
      >
        {isDesktop ? "Инструкция по составлению раскладки" : "Инструкция"}
      </Button>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Инструкция по составлению раскладки"
        size={isMobile ? "100%" : "lg"}
        fullScreen={isMobile}
        centered={!isMobile}
      >
        <InstructionsContent />
      </Modal>
    </>
  );
}