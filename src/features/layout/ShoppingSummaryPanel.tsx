"use client";

import { useLanguage } from "@/src/app/language";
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
  const { t } = useLanguage();
  const collapsedText = useMemo(() => {
    if (summary.menuIndexForTripDay.length <= TRIP_PLAN_DETAIL_LIMIT) return null;
    return t.longTrip(summary.menuIndexForTripDay.length, formatMenuRepeats(summary.repeats, t.menu));
  }, [summary.menuIndexForTripDay.length, summary.repeats, t]);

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
            {t.day} {i + 1} {t.menuArrow} {idx + 1}
          </Text>
        ))}
      </Text>
      <Text size="sm" c="dimmed" lh={1.6} visibleFrom="sm">
        {summary.menuIndexForTripDay.map((idx, i) => (
          <Text component="span" key={`${i}-${idx}-inline`}>
            {t.day} {i + 1} {t.menuArrow} {idx + 1}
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
  const { t } = useLanguage();
  return (
    <Stack gap="md">
      <Group justify="space-between" align="flex-start" wrap="wrap">
        <Group gap="sm">
          <Badge size="lg" variant="light" color="teal">
            {people} {t.peopleShort(people)}
          </Badge>
          <Badge size="lg" variant="light" color="blue">
            {days} {t.daysShort(days)}
          </Badge>
        </Group>
        <PdfExportButton data={exportData} />
      </Group>

      <Alert variant="light" color="gray" radius="md" p={{ base: "sm", sm: "md" }}>
        <Text size="sm" mb={6}>
          {t.repeats}{" "}
          <b>{formatMenuRepeats(summary.repeats, t.menu)}</b>
        </Text>
        <TripPlanText summary={summary} />
      </Alert>

      <Paper withBorder radius="md" p={{ base: "sm", sm: "md" }} shadow="xs">
        <Text fw={600} mb="sm">
          {t.shoppingTitle}
        </Text>

        {summary.totalsByName.length === 0 ? (
          <Text c="dimmed" size="sm">
            {t.noItems}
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
                      <Table.Th>{t.item}</Table.Th>
                      <Table.Th style={{ width: 160 }}>{t.sum}</Table.Th>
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
