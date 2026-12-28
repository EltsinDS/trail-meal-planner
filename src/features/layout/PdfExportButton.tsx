"use client";

import { Button, Group, NativeSelect } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconDownload } from "@tabler/icons-react";
import { useLocalStorageState } from "@/src/app/hooks/useLocalStorageState";
import { useState } from "react";
import { useIsMobile } from "@/src/app/hooks/useBreakpoint";
import type { LayoutPdfData } from "@/src/app/utils/exportLayoutPdf";
import { exportLayoutPdf } from "@/src/app/utils/exportLayoutPdf";

export function PdfExportButton({ data }: { data: LayoutPdfData }) {
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(false);

  const { value, setValue } = useLocalStorageState("trail_pdf_language", "ru");
  const language = value === "en" ? "en" : "ru";
  const handleExport = async () => {
    setLoading(true);
    try {
      await exportLayoutPdf(data, language);
      notifications.show({
        title: "PDF сохранён",
        message: "Файл с раскладкой и списком закупки скачан",
        color: "teal",
      });
    } catch (error) {
      notifications.show({
        title: "Не удалось создать PDF",
        message: error instanceof Error ? error.message : "Попробуйте ещё раз",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Group gap="xs" wrap="nowrap" w={isMobile ? "100%" : undefined}>
      <NativeSelect
        aria-label="Язык PDF"
        value={language}
        data={[
          { label: "RU", value: "ru" },
          { label: "EN", value: "en" },
        ]}
        w={80}
        size={isMobile ? "md" : "sm"}
        disabled={loading}
        onChange={(event) => setValue(event.currentTarget.value)}
      />
      <Button
        variant="light"
        size={isMobile ? "md" : "sm"}
        style={{ flex: isMobile ? 1 : undefined }}
        leftSection={<IconDownload size={16} />}
        loading={loading}
        onClick={() => void handleExport()}
      >
        Скачать PDF
      </Button>
    </Group>
  );
}
