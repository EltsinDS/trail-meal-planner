"use client";

import { useLanguage } from "@/src/app/language";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button, Stack, Text, Title } from "@mantine/core";
import { useLocalStorageState } from "@/src/app/hooks/useLocalStorageState";
import type { CustomLayout } from "@/src/app/types/layout";
import { CustomLayoutDetail } from "@/src/features/layout/CustomLayoutDetail";
import { usePathname, useRouter } from "next/navigation";
import { CUSTOM_LAYOUTS_STORAGE_KEY } from "@/src/app/constants/storage";
import { makeUniqueSlug } from "@/src/app/utils/uniqueSlug";
import { getCustomLayoutSlugFromPathname } from "@/src/app/utils/slugify";

type StorageState = {
  version: 1;
  layouts: CustomLayout[];
};

export default function CustomLayoutDetailsPage() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const slug = getCustomLayoutSlugFromPathname(pathname);
  const router = useRouter();
  const { value: storage, setValue: setStorage, hydrated } = useLocalStorageState<StorageState>(
    CUSTOM_LAYOUTS_STORAGE_KEY,
    { version: 1, layouts: [] },
  );
  const [recheckDone, setRecheckDone] = useState(false);

  const layout = useMemo(() => {
    if (!slug) return undefined;
    return storage.layouts.find((item) => item.slug === slug);
  }, [storage.layouts, slug]);

  const resolveSlug = useCallback(
    (name: string) =>
      makeUniqueSlug(
        name,
        storage.layouts.map((item) => item.slug),
        slug,
      ),
    [storage.layouts, slug],
  );

  const onLayoutChange = useCallback(
    (nextLayout: CustomLayout, prevSlug: string) => {
      setStorage((prev) => ({
        ...prev,
        layouts: prev.layouts.map((item) => (item.slug === prevSlug ? nextLayout : item)),
      }));

      if (nextLayout.slug !== prevSlug) {
        router.replace(`/custom/${nextLayout.slug}`);
      }
    },
    [router, setStorage],
  );

  useEffect(() => {
    setRecheckDone(false);
  }, [slug]);

  useEffect(() => {
    if (!hydrated || layout || recheckDone || !slug) return;

    try {
      const raw = localStorage.getItem(CUSTOM_LAYOUTS_STORAGE_KEY);
      if (!raw) {
        setRecheckDone(true);
        return;
      }

      const parsed = JSON.parse(raw) as StorageState;
      if (parsed.layouts.some((item) => item.slug === slug)) {
        setStorage(parsed);
      }
    } catch {
      // ignore
    } finally {
      setRecheckDone(true);
    }
  }, [hydrated, layout, recheckDone, setStorage, slug]);

  if (!slug) {
    return (
      <Stack gap="md">
        <Title order={2}>{t.invalidAddress}</Title>
        <Text c="dimmed">{t.invalidHint}</Text>
        <Button onClick={() => router.push("/custom")}>{t.back}</Button>
      </Stack>
    );
  }

  if (!hydrated || (!layout && !recheckDone)) {
    return <Text>{t.loading}</Text>;
  }

  if (!layout) {
    return (
      <Stack gap="md">
        <Title order={2}>{t.missingPlan}</Title>
        <Text c="dimmed">{t.missingHint}</Text>
        <Button onClick={() => router.push("/custom")}>{t.back}</Button>
      </Stack>
    );
  }

  return (
    <CustomLayoutDetail
      layout={layout}
      resolveSlug={resolveSlug}
      onLayoutChange={onLayoutChange}
    />
  );
}
