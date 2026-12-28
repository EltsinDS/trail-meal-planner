"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  AppShell as MantineAppShell,
  Box,
  Container,
  Group,
  SegmentedControl,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import type { PropsWithChildren } from "react";

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const router = useRouter();
  const activeTab = pathname.startsWith("/custom") ? "custom" : "preset";

  const navigate = (value: string) => {
    router.push(value === "preset" ? "/preset" : "/custom");
  };

  return (
    <MantineAppShell
      header={{ height: { base: 104, sm: 72 } }}
      padding={{ base: "xs", sm: "md", md: "lg" }}
      bg="gray.0"
    >
      <MantineAppShell.Header withBorder>
        <Container size="lg" h="100%" px={{ base: "xs", sm: "md" }}>
          <Stack gap="xs" justify="center" h="100%" py="xs" hiddenFrom="sm">
            <Box>
              <Title order={4} lh={1.2}>
                Калькулятор раскладки
              </Title>
              <Text size="xs" c="dimmed">
                Меню на 3 дня и список закупки
              </Text>
            </Box>
            <SegmentedControl
              fullWidth
              size="xs"
              value={activeTab}
              onChange={navigate}
              data={[
                { label: "Пресет", value: "preset" },
                { label: "Своя", value: "custom" },
              ]}
            />
          </Stack>

          <Group h="100%" justify="space-between" wrap="nowrap" gap="md" visibleFrom="sm">
            <Box maw={{ base: 360, md: undefined }}>
              <Title order={3} lh={1.2}>
                Калькулятор раскладки
              </Title>
              <Text size="sm" c="dimmed">
                Меню на 3 дня и список закупки
              </Text>
            </Box>

            <SegmentedControl
              value={activeTab}
              onChange={navigate}
              data={[
                { label: "Пресет", value: "preset" },
                { label: "Своя", value: "custom" },
              ]}
              hiddenFrom="md"
            />
            <SegmentedControl
              value={activeTab}
              onChange={navigate}
              data={[
                { label: "Предустановленная", value: "preset" },
                { label: "Своя раскладка", value: "custom" },
              ]}
              visibleFrom="md"
            />
          </Group>
        </Container>
      </MantineAppShell.Header>

      <MantineAppShell.Main>
        <Container size="lg" pb={{ base: "lg", md: "xl" }} px={{ base: "xs", sm: "md" }}>
          {children}
        </Container>
      </MantineAppShell.Main>
    </MantineAppShell>
  );
}
