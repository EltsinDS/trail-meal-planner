"use client";

import { useState } from "react";
import { Button, FileButton, Group } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconDownload, IconUpload } from "@tabler/icons-react";
import { exportPlans, importPlans, maxTransferBytes } from "@/src/app/utils/transfer";
import type { CustomLayout } from "@/src/app/types/layout";

type Props = {
  layouts: CustomLayout[];
  save: (layouts: CustomLayout[]) => boolean;
};

export function TransferButtons({ layouts, save }: Props) {
  const [busy, setBusy] = useState(false);

  function download() {
    try {
      const url = URL.createObjectURL(exportPlans(layouts));
      const link = document.createElement("a");
      link.href = url;
      link.download = "trail-meal-plans.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      notifications.show({ color: "red", message: "Проверьте раскладки и размер файла (до 5 МБ)." });
    }
  }

  async function upload(file: File | null) {
    if (!file) return;
    setBusy(true);
    try {
      if (file.size > maxTransferBytes) throw new Error("Too large");
      const next = importPlans(await file.text(), layouts);
      if (save(next)) {
        notifications.show({ message: `Добавлено раскладок: ${next.length - layouts.length}` });
      } else {
        notifications.show({ color: "red", message: "Список изменился или нет места. Обновите страницу и повторите импорт." });
      }
    } catch {
      notifications.show({ color: "red", message: "Выберите JSON с раскладками до 5 МБ, сохранённый в этом приложении." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Group gap="xs">
      <FileButton onChange={upload} accept=".json,application/json">
        {props => <Button {...props} variant="light" size="xs" loading={busy} leftSection={<IconUpload size={15} />}>Импорт JSON</Button>}
      </FileButton>
      <Button variant="light" size="xs" disabled={!layouts.length} onClick={download} leftSection={<IconDownload size={15} />}>Экспорт JSON</Button>
    </Group>
  );
}
