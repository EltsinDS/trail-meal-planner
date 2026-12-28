"use client";

import { useLanguage } from "@/src/app/language";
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
  const { t } = useLanguage();
  return (
    <Paper withBorder radius="md" p={{ base: "sm", sm: "md" }} shadow="xs">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        <NumberInput
          inputMode="numeric"
          label={t.people}
          description={t.peopleHint}
          min={1}
          step={1}
          value={people}
          readOnly={peopleReadOnly}
          disabled={peopleReadOnly}
          onChange={(v) => onPeopleChange?.(typeof v === "number" ? v : people)}
        />
        <NumberInput
          inputMode="numeric"
          label={t.days}
          description={t.daysHint}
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
  const { t } = useLanguage();
  return (
    <Stack gap="md">
      <div>
        <Text fw={600} mb="xs">
          {t.what}
        </Text>
        <Text size="sm">
          {t.whatText}
        </Text>
      </div>

      <div>
        <Text fw={600} mb="xs">
          {t.createHelp}
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            {t.createStep}
          </List.Item>
          <List.Item>
            {t.nameStep}
          </List.Item>
          <List.Item>
            {t.sourceStep}
          </List.Item>
          <List.Item>
            {t.storageStep}
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          {t.editHelp}
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            {t.menuStep}
          </List.Item>
          <List.Item>
            {t.addStep}
          </List.Item>
          <List.Item>
            {t.deleteStep}
          </List.Item>
          <List.Item>
            {t.unitsStep}
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          {t.mathHelp}
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            {t.portionStep}
          </List.Item>
          <List.Item>
            {t.totalsStep}
          </List.Item>
          <List.Item>
            {t.extraStep}
          </List.Item>
        </List>
      </div>

      <div>
        <Text fw={600} mb="xs">
          {t.sampleHelp}
        </Text>
        <Text size="sm">
          {t.sampleStep}
        </Text>
      </div>
    </Stack>
  );
}

export function InstructionsButton({ size = "sm" }: { size?: "xs" | "sm" | "md" }) {
  const { t } = useLanguage();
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
        {isDesktop ? t.instructions : t.help}
      </Button>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title={t.instructions}
        size={isMobile ? "100%" : "lg"}
        fullScreen={isMobile}
        centered={!isMobile}
      >
        <InstructionsContent />
      </Modal>
    </>
  );
}