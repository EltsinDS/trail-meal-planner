"use client";

import { Alert, Badge, Box, Group, Paper, ScrollArea, Stack, Table, Text } from "@mantine/core";
import { memo, useMemo } from "react";
import { shoppingRowKey, type ShoppingSummary } from "@/src/app/utils/calcShopping";
import { formatQuantityWithUnit } from "@/src/app/utils/formatNumber";
import { formatMenuRepeats } from "@/src/app/utils/menu";
import type { LayoutPdfData } from "@/src/app/utils/exportLayoutPdf";
import { PdfExportButton } from "@/src/features/layout/PdfExportButton";

const TRIP_PLAN_DETAIL_LIMIT = 14;

type ShoppingSummaryPanelProps = {
  summary: ShoppingSummary;
  people: number;
  days: number;
  exportData: LayoutPdfData;
};

function TripPlanText({ summary }: { summary: ShoppingSummary }) {
  const collapsedText = useMemo(() => {
    if (summary.menuIndexForTripDay.length <= TRIP_PLAN_DETAIL_LIMIT) return null;
    return `Подробная схема скрыта для длинных поездок (${summary.menuIndexForTripDay.length} дн.). Меню повторяется по кругу: ${formatMenuRepeats(summary.repeats)}.`;
  }, [summary.menuIndexForTripDay.length, summary.repeats]);

  if (collapsedText) {
    return (
      <Text size="sm" c="dimmed" lh={1.6}>
        {collapsedText}
      </Text>
    );
  }

  return (
    <>
      <Text size="sm" c="dimmed" lh={1.6} hiddenFrom="sm">
        {summary.menuIndexForTripDay.map((idx, i) => (
          <Text component="span" key={`${i}-${idx}`} display="block">
            День {i + 1} → меню {idx + 1}
          </Text>
        ))}
      </Text>
      <Text size="sm" c="dimmed" lh={1.6} visibleFrom="sm">
        {summary.menuIndexForTripDay.map((idx, i) => (
          <Text component="span" key={`${i}-${idx}-inline`}>
            День {i + 1} → меню {idx + 1}
            {i < summary.menuIndexForTripDay.length - 1 ? " · " : ""}
          </Text>
        ))}
      </Text>
    </>
  );
}

export const ShoppingSummaryPanel = memo(function ShoppingSummaryPanel({
  summary,
  people,
  days,
  exportData,
}: ShoppingSummaryPanelProps) {
  return (
    <Stack gap="md">
      <Stack gap="sm" hiddenFrom="sm">
        <Group gap="sm">
          <Badge size="lg" variant="light" color="teal">
            {people} чел.
          </Badge>
          <Badge size="lg" variant="light" color="blue">
            {days} дн.
          </Badge>
        </Group>
        <PdfExportButton data={exportData} />
      </Stack>

      <Group justify="space-between" align="flex-start" wrap="wrap" visibleFrom="sm">
        <Group gap="sm">
          <Badge size="lg" variant="light" color="teal">
            {people} чел.
          </Badge>
          <Badge size="lg" variant="light" color="blue">
            {days} дн.
          </Badge>
        </Group>
        <PdfExportButton data={exportData} />
      </Group>

      <Alert variant="light" color="gray" radius="md" p={{ base: "sm", sm: "md" }}>
        <Text size="sm" mb={6}>
          Повторение меню:{" "}
          <b>{formatMenuRepeats(summary.repeats)}</b>
        </Text>
        <TripPlanText summary={summary} />
      </Alert>

      <Paper withBorder radius="md" p={{ base: "sm", sm: "md" }} shadow="xs">
        <Text fw={600} mb="sm">
          Список продуктов на всю поездку
        </Text>

        {summary.totalsByName.length === 0 ? (
          <Text c="dimmed" size="sm">
            Нет продуктов для расчёта
          </Text>
        ) : (
          <>
            <Stack gap="sm" hiddenFrom="sm">
              {summary.totalsByName.map((row) => (
                <Paper key={shoppingRowKey(row)} withBorder radius="sm" p="sm">
                  <Group justify="space-between" align="flex-start" wrap="nowrap" gap="md">
                    <Text size="sm" style={{ wordBreak: "break-word" }}>
                      {row.name}
                    </Text>
                    <Text size="sm" fw={600} style={{ flexShrink: 0 }}>
                      {formatQuantityWithUnit(row.total, row.unit)}
                    </Text>
                  </Group>
                </Paper>
              ))}
            </Stack>

            <Box visibleFrom="sm">
              <ScrollArea type="auto" offsetScrollbars>
                <Table striped highlightOnHover withTableBorder style={{ minWidth: 420 }}>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Продукт</Table.Th>
                      <Table.Th style={{ width: 160 }}>Итого</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {summary.totalsByName.map((row) => (
                      <Table.Tr key={shoppingRowKey(row)}>
                        <Table.Td>{row.name}</Table.Td>
                        <Table.Td>{formatQuantityWithUnit(row.total, row.unit)}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </ScrollArea>
            </Box>
          </>
        )}
      </Paper>
    </Stack>
  );
});
