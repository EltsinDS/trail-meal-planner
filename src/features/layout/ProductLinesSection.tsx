"use client";

import { useLanguage } from "@/src/app/language";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Group,
  NumberInput,
  Paper,
  ScrollArea,
  SimpleGrid,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { memo, useCallback, useEffect, useState, type KeyboardEvent } from "react";
import type { ProductLine } from "@/src/app/types/layout";
import { newLineId } from "@/src/app/utils/id";
import { normalizeDecimal, readQuantity } from "@/src/app/utils/quantity";
import { formatQuantityWithUnit } from "@/src/app/utils/formatNumber";


export type ProductLinesSectionProps = {
  title: string;
  lines: ProductLine[];
  people: number;
  isEditable: boolean;
  onChangeLines: (next: ProductLine[]) => void;
  quantityMode?: "perPerson" | "absolute";
  quantityLabel?: string;
  defaultUnit?: string;
};

function updateLine(lines: ProductLine[], id: string, patch: Partial<ProductLine>) {
  return lines.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

function blurOnEnter(e: KeyboardEvent<HTMLInputElement>) {
  if (e.key === "Enter") {
    e.currentTarget.blur();
  }
}

function useProductLineDraft(line: ProductLine) {
  const [nameDraft, setNameDraft] = useState(line.name);
  const [perPersonDraft, setPerPersonDraft] = useState<string | number>(line.perPerson);
  const [unitDraft, setUnitDraft] = useState(line.unit ?? "");

  useEffect(() => {
    setNameDraft(line.name);
    setPerPersonDraft(line.perPerson);
    setUnitDraft(line.unit ?? "");
  }, [line.name, line.perPerson, line.unit]);

  return {
    nameDraft,
    setNameDraft,
    perPersonDraft,
    setPerPersonDraft,
    unitDraft,
    setUnitDraft,
  };
}

const EditableProductLineFields = memo(function EditableProductLineFields({
  line,
  lines,
  people,
  quantityMode,
  quantityLabel,
  onChangeLines,
  layout,
}: {
  line: ProductLine;
  lines: ProductLine[];
  people: number;
  quantityMode: "perPerson" | "absolute";
  quantityLabel: string;
  onChangeLines: (next: ProductLine[]) => void;
  layout: "card" | "table";
}) {
  const { t } = useLanguage();
  const { nameDraft, setNameDraft, perPersonDraft, setPerPersonDraft, unitDraft, setUnitDraft } =
    useProductLineDraft(line);

  const commitPatch = (patch: Partial<ProductLine>) => {
    onChangeLines(updateLine(lines, line.id, patch));
  };

  const commitName = () => {
    if (nameDraft !== line.name) {
      commitPatch({ name: nameDraft });
    }
  };

  const commitPerPerson = () => {
    const nextPerPerson = readQuantity(perPersonDraft) ?? line.perPerson;
    setPerPersonDraft(nextPerPerson);
    if (nextPerPerson !== line.perPerson) {
      commitPatch({ perPerson: nextPerPerson });
    }
  };

  const commitUnit = () => {
    const nextUnit = unitDraft.trim() || undefined;
    const currentUnit = line.unit?.trim() || undefined;
    if (nextUnit !== currentUnit) {
      commitPatch({ unit: nextUnit });
    }
  };

  const quantityInput = (
    <NumberInput
      inputMode="decimal"
      label={layout === "card" ? quantityLabel : undefined}
      aria-label={quantityLabel}
      value={perPersonDraft}
      step={0.001}
      min={0}
      allowNegative={false}
      onInputCapture={event => {
        // A whole value can arrive in one input event, bypassing key and paste handling.
        const input = event.currentTarget;
        const normalized = normalizeDecimal(input.value);
        if (normalized !== input.value) {
          const index = input.value.indexOf(",");
          input.setRangeText(".", index, index + 1, "preserve");
        }
      }}
      onChange={setPerPersonDraft}
      onBlur={commitPerPerson}
      onKeyDown={blurOnEnter}
    />
  );
  const displayPerPerson = readQuantity(perPersonDraft) ?? line.perPerson;
  const displayUnit = unitDraft.trim() || undefined;
  const total =
    quantityMode === "absolute" ? displayPerPerson : displayPerPerson * people;

  if (layout === "card") {
    return (
      <>
        <TextInput
          aria-label={t.itemName}
          placeholder={t.itemName}
          value={nameDraft}
          onChange={(e) => setNameDraft(e.target.value)}
          onBlur={commitName}
          onKeyDown={blurOnEnter}
        />

        <SimpleGrid cols={3} spacing="xs">
          {quantityInput}

          <TextInput
            label={t.unitShort}
            placeholder={t.unitHint}
            value={unitDraft}
            onChange={(e) => setUnitDraft(e.target.value)}
            onBlur={commitUnit}
            onKeyDown={blurOnEnter}
          />

          <div>
            <Text size="xs" c="dimmed">
              {t.total}
            </Text>
            <Text size="sm" fw={500}>
              {formatQuantityWithUnit(total, displayUnit)}
            </Text>
          </div>
        </SimpleGrid>
      </>
    );
  }

  return (
    <>
      <Table.Td>
        <TextInput
          aria-label={t.itemName}
          placeholder={t.itemName}
          value={nameDraft}
          onChange={(e) => setNameDraft(e.target.value)}
          onBlur={commitName}
          onKeyDown={blurOnEnter}
        />
      </Table.Td>
      <Table.Td>
        {quantityInput}
      </Table.Td>
      <Table.Td>
        <TextInput
          aria-label={t.unit}
          placeholder={t.kilogram}
          value={unitDraft}
          onChange={(e) => setUnitDraft(e.target.value)}
          onBlur={commitUnit}
          onKeyDown={blurOnEnter}
        />
      </Table.Td>
      <Table.Td>
        <Text size="sm" fw={500}>
          {formatQuantityWithUnit(total, displayUnit)}
        </Text>
      </Table.Td>
    </>
  );
});

const ProductLineCard = memo(
  function ProductLineCard({
    line,
    lines,
    people,
    isEditable,
    quantityMode,
    quantityLabel,
    onChangeLines,
  }: {
    line: ProductLine;
    lines: ProductLine[];
    people: number;
    isEditable: boolean;
    quantityMode: "perPerson" | "absolute";
    quantityLabel: string;
    onChangeLines: (next: ProductLine[]) => void;
  }) {
  const { t } = useLanguage();
    const total = quantityMode === "absolute" ? line.perPerson : line.perPerson * people;

    return (
      <Paper withBorder radius="sm" p="sm">
        <Stack gap="xs">
          {isEditable ? (
            <EditableProductLineFields
              line={line}
              lines={lines}
              people={people}
              quantityMode={quantityMode}
              quantityLabel={quantityLabel}
              onChangeLines={onChangeLines}
              layout="card"
            />
          ) : (
            <>
              <Text size="sm" fw={500}>
                {line.name}
              </Text>

              <SimpleGrid cols={3} spacing="xs">
                <div>
                  <Text size="xs" c="dimmed">
                    {quantityLabel}
                  </Text>
                  <Text size="sm">{formatQuantityWithUnit(line.perPerson, line.unit)}</Text>
                </div>

                <div>
                  <Text size="xs" c="dimmed">
                    {t.unitShort}
                  </Text>
                  <Text size="sm">{line.unit?.trim() || "—"}</Text>
                </div>

                <div>
                  <Text size="xs" c="dimmed">
                    {t.total}
                  </Text>
                  <Text size="sm" fw={500}>
                    {formatQuantityWithUnit(total, line.unit)}
                  </Text>
                </div>
              </SimpleGrid>
            </>
          )}

          {isEditable ? (
            <Group justify="flex-end">
              <ActionIcon data-touch-target
                variant="subtle"
                color="red"
                aria-label={t.deleteItem}
                onClick={() => onChangeLines(lines.filter((item) => item.id !== line.id))}
              >
                <IconTrash size={16} />
              </ActionIcon>
            </Group>
          ) : null}
        </Stack>
      </Paper>
    );
  },
  (prev, next) =>
    prev.line === next.line &&
    prev.people === next.people &&
    prev.isEditable === next.isEditable &&
    prev.quantityMode === next.quantityMode &&
    prev.quantityLabel === next.quantityLabel &&
    prev.onChangeLines === next.onChangeLines,
);

function ProductLinesTable({
  lines,
  people,
  isEditable,
  quantityMode,
  quantityLabel,
  onChangeLines,
}: {
  lines: ProductLine[];
  people: number;
  isEditable: boolean;
  quantityMode: "perPerson" | "absolute";
  quantityLabel: string;
  onChangeLines: (next: ProductLine[]) => void;
}) {
  const { t } = useLanguage();
  return (
    <ScrollArea type="auto" offsetScrollbars>
      <Table striped highlightOnHover withTableBorder style={{ minWidth: 680 }}>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>{t.item}</Table.Th>
            <Table.Th style={{ width: 120 }}>{quantityLabel}</Table.Th>
            <Table.Th style={{ width: 72 }}>{t.unitShort}</Table.Th>
            <Table.Th style={{ width: 120 }}>{t.total}</Table.Th>
            {isEditable ? <Table.Th style={{ width: 48 }} /> : null}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {lines.map((line) => {
            const total =
              quantityMode === "absolute" ? line.perPerson : line.perPerson * people;

            return (
              <Table.Tr key={line.id}>
                {isEditable ? (
                  <EditableProductLineFields
                    line={line}
                    lines={lines}
                    people={people}
                    quantityMode={quantityMode}
                    quantityLabel={quantityLabel}
                    onChangeLines={onChangeLines}
                    layout="table"
                  />
                ) : (
                  <>
                    <Table.Td>
                      <Text size="sm">{line.name}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">
                        {formatQuantityWithUnit(line.perPerson, line.unit)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{line.unit?.trim() || "—"}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" fw={500}>
                        {formatQuantityWithUnit(total, line.unit)}
                      </Text>
                    </Table.Td>
                  </>
                )}
                {isEditable ? (
                  <Table.Td>
                    <ActionIcon data-touch-target
                      variant="subtle"
                      color="red"
                      aria-label={t.deleteItem}
                      onClick={() =>
                        onChangeLines(lines.filter((item) => item.id !== line.id))
                      }
                    >
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Table.Td>
                ) : null}
              </Table.Tr>
            );
          })}
        </Table.Tbody>
      </Table>
    </ScrollArea>
  );
}

export const ProductLinesSection = memo(function ProductLinesSection({
  title,
  lines,
  people,
  isEditable,
  onChangeLines,
  quantityMode = "perPerson",
  quantityLabel: label,
  defaultUnit: unit,
}: ProductLinesSectionProps) {
  const { t } = useLanguage();
  const quantityLabel = label ?? t.portion;
  const defaultUnit = unit ?? t.kilogram;
  const mealColors: Record<string, string> = {
    [t.breakfast]: "orange",
    [t.lunch]: "yellow",
    [t.dinner]: "grape",
  };
  const mealColor = mealColors[title] ?? "teal";

  const addLine = useCallback(() => {
    onChangeLines([
      ...lines,
      { id: newLineId("line"), name: "", perPerson: 0, unit: defaultUnit },
    ]);
  }, [defaultUnit, lines, onChangeLines]);

  return (
    <Paper withBorder radius="md" p={{ base: "sm", sm: "md" }} shadow="xs">
      <Group justify="space-between" mb="sm" align="flex-start" wrap="wrap" gap="xs">
        <Group gap="xs">
          <Badge color={mealColor} variant="light">
            {title}
          </Badge>
          <Text size="sm" c="dimmed">
            {lines.length} {lines.length === 1 ? t.itemShort : t.items}
          </Text>
        </Group>

        {isEditable ? (
          <Button size="xs" variant="light" onClick={addLine}>
            {t.add}
          </Button>
        ) : null}
      </Group>

      {lines.length === 0 ? (
        <Text c="dimmed" size="sm">
          {t.empty}
        </Text>
      ) : (
        <>
          <Stack gap="sm" hiddenFrom="sm">
            {lines.map((line) => (
              <ProductLineCard
                key={line.id}
                line={line}
                lines={lines}
                people={people}
                isEditable={isEditable}
                quantityMode={quantityMode}
                quantityLabel={quantityLabel}
                onChangeLines={onChangeLines}
              />
            ))}
          </Stack>

          <Box visibleFrom="sm">
            <ProductLinesTable
              lines={lines}
              people={people}
              isEditable={isEditable}
              quantityMode={quantityMode}
              quantityLabel={quantityLabel}
              onChangeLines={onChangeLines}
            />
          </Box>
        </>
      )}
    </Paper>
  );
});

export const MenuDayPanel = memo(function MenuDayPanel({
  menuIndex,
  breakfast,
  lunch,
  dinner,
  people,
  isEditable,
  onChangeMeal,
}: {
  menuIndex: number;
  breakfast: ProductLine[];
  lunch: ProductLine[];
  dinner: ProductLine[];
  people: number;
  isEditable: boolean;
  onChangeMeal: (meal: "breakfast" | "lunch" | "dinner", lines: ProductLine[]) => void;
}) {
  const { t } = useLanguage();
  const onBreakfastChange = useCallback(
    (next: ProductLine[]) => onChangeMeal("breakfast", next),
    [onChangeMeal],
  );
  const onLunchChange = useCallback(
    (next: ProductLine[]) => onChangeMeal("lunch", next),
    [onChangeMeal],
  );
  const onDinnerChange = useCallback(
    (next: ProductLine[]) => onChangeMeal("dinner", next),
    [onChangeMeal],
  );

  return (
    <Stack gap="md">
      <Title order={5} hiddenFrom="sm">
        {t.cycleDay} {menuIndex + 1}
      </Title>
      <Title order={4} visibleFrom="sm">
        {t.cycleDay} {menuIndex + 1}
      </Title>
      <ProductLinesSection
        title={t.breakfast}
        lines={breakfast}
        people={people}
        isEditable={isEditable}
        onChangeLines={onBreakfastChange}
      />
      <ProductLinesSection
        title={t.lunch}
        lines={lunch}
        people={people}
        isEditable={isEditable}
        onChangeLines={onLunchChange}
      />
      <ProductLinesSection
        title={t.dinner}
        lines={dinner}
        people={people}
        isEditable={isEditable}
        onChangeLines={onDinnerChange}
      />
    </Stack>
  );
});
