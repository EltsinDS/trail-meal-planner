"use client";

import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconDownload } from "@tabler/icons-react";
import { useState } from "react";
import { useIsMobile } from "@/src/app/hooks/useBreakpoint";
import type { LayoutPdfData } from "@/src/app/utils/exportLayoutPdf";
import { exportLayoutPdf } from "@/src/app/utils/exportLayoutPdf";

export function PdfExportButton({ data }: { data: LayoutPdfData }) {
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await exportLayoutPdf(data);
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
    <Button
      variant="light"
      size="sm"
      fullWidth={isMobile}
      leftSection={<IconDownload size={16} />}
      loading={loading}
      onClick={() => void handleExport()}
    >
      Скачать PDF
    </Button>
  );
}
