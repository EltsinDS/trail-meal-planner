"use client";

import { useLanguage } from "@/src/app/language";
import { usePathname, useRouter } from "next/navigation";
import {
  AppShell as MantineAppShell,
  Box,
  Container,
  Group,
  NativeSelect,
  SegmentedControl,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import type { PropsWithChildren } from "react";

export function AppShell({ children }: PropsWithChildren) {
  const { t, language, setLanguage } = useLanguage();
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
          <Stack gap="xs" justify="center" h="100%">
            <Group justify="space-between" wrap="nowrap" gap="xs">
              <Box flex={1}>
                <Title order={3} fz={{ base: 16, sm: 20 }} lh={1.2}>{t.title}</Title>
                <Text size="xs" c="dimmed" visibleFrom="xs">{t.tagline}</Text>
              </Box>
              <SegmentedControl
                visibleFrom="sm"
                value={activeTab}
                onChange={navigate}
                data={[
                  { label: t.sampleLong, value: "preset" },
                  { label: t.customLong, value: "custom" },
                ]}
              />
              <NativeSelect
                aria-label={t.language}
                value={language}
                onChange={event => setLanguage(event.currentTarget.value === "en" ? "en" : "ru")}
                data={[{ label: "RU", value: "ru" }, { label: "EN", value: "en" }]}
                w={76}
              />
            </Group>
            <SegmentedControl
              hiddenFrom="sm"
              fullWidth
              size="xs"
              value={activeTab}
              onChange={navigate}
              data={[
                { label: t.sample, value: "preset" },
                { label: t.custom, value: "custom" },
              ]}
            />
          </Stack>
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
