"use client";

import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { useEffect, type PropsWithChildren } from "react";
import { LanguageProvider } from "../language";
import { appTheme } from "@/src/app/theme";

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/worker.js", { updateViaCache: "none" })
        .catch(() => console.warn("Offline storage unavailable"));
    }
  }, []);
  return (
    <MantineProvider theme={appTheme} defaultColorScheme="light">
      <ModalsProvider>
        <Notifications position="top-right" />
        <LanguageProvider>{children}</LanguageProvider>
      </ModalsProvider>
    </MantineProvider>
  );
}
