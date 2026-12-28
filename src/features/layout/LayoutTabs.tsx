"use client";

import { useLanguage } from "@/src/app/language";
import { ActionIcon, Box, Group, Paper, ScrollArea, Tabs, Tooltip } from "@mantine/core";
import { IconPlus, IconX } from "@tabler/icons-react";
import type { PropsWithChildren } from "react";
import { menuTabValue } from "@/src/app/utils/menu";

type LayoutTabsProps = PropsWithChildren<{
  menuCount: number;
  showExtraProductsTab?: boolean;
  onAddMenu?: () => void;
  onRemoveMenu?: (menuIndex: number) => void;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}>;

function MenuTabs({
  menuCount,
  showExtraProductsTab,
  onAddMenu,
  onRemoveMenu,
  isDesktop,
}: {
  menuCount: number;
  showExtraProductsTab?: boolean;
  onAddMenu?: () => void;
  onRemoveMenu?: (menuIndex: number) => void;
  isDesktop: boolean;
}) {
  const { t } = useLanguage();
  return (
    <Group gap={isDesktop ? 4 : 6} wrap="nowrap" align="center" style={{ width: "max-content" }}>
      <Tabs.List
        grow={isDesktop}
        style={isDesktop ? { flex: 1 } : { flexWrap: "nowrap", width: "max-content" }}
      >
        {Array.from({ length: menuCount }, (_, index) => (
          <Tabs.Tab key={menuTabValue(index)} value={menuTabValue(index)}>
            <Group gap={6} wrap="nowrap" align="center">
              {t.menu} {index + 1}
              {onRemoveMenu && menuCount > 1 ? (
                <Tooltip label={t.removeMenu(index + 1)} withArrow>
                  <ActionIcon
                    component="span"
                    variant="subtle"
                    color="red"
                    size="xs"
                    aria-label={t.removeMenu(index + 1)}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      onRemoveMenu(index);
                    }}
                  >
                    <IconX size={12} stroke={2.5} />
                  </ActionIcon>
                </Tooltip>
              ) : null}
            </Group>
          </Tabs.Tab>
        ))}

        {onAddMenu ? (
          <Box component="span" style={{ display: "inline-flex", alignSelf: "center" }}>
            <Tooltip label={t.addMenu} withArrow>
              <ActionIcon
                variant="light"
                color="teal"
                size={isDesktop ? "sm" : "md"}
                aria-label={t.addMenu}
                onClick={onAddMenu}
                mx={4}
              >
                <IconPlus size={14} />
              </ActionIcon>
            </Tooltip>
          </Box>
        ) : null}

        {showExtraProductsTab ? <Tabs.Tab value="extra">{t.extraTab}</Tabs.Tab> : null}
        <Tabs.Tab value="buy">{t.shopping}</Tabs.Tab>
      </Tabs.List>
    </Group>
  );
}

export function LayoutTabs({
  children,
  menuCount,
  showExtraProductsTab = false,
  onAddMenu,
  onRemoveMenu,
  value,
  defaultValue = menuTabValue(0),
  onChange,
}: LayoutTabsProps) {
  const menuTabsProps = {
    menuCount,
    showExtraProductsTab,
    onAddMenu,
    onRemoveMenu,
  };

  return (
    <Paper withBorder radius="md" p={{ base: "sm", sm: "md", md: "lg" }} shadow="xs">
      <Tabs
        value={value}
        defaultValue={value ? undefined : defaultValue}
        onChange={(next) => next && onChange?.(next)}
        keepMounted={false}
      >
        <Box hiddenFrom="md">
          <ScrollArea type="auto" offsetScrollbars mb="xs">
            <MenuTabs {...menuTabsProps} isDesktop={false} />
          </ScrollArea>
        </Box>
        <Box visibleFrom="md">
          <MenuTabs {...menuTabsProps} isDesktop />
        </Box>
        {children}
      </Tabs>
    </Paper>
  );
}
