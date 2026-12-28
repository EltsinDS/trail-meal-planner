"use client";

import { useMediaQuery } from "@mantine/hooks";
import { mediaQueries } from "@/src/app/constants/breakpoints";

const mediaQueryOptions = { getInitialValueInEffect: true } as const;

/** Matches SSR and first client paint to avoid hydration mismatch; updates after mount. */
export function useIsMobile() {
  return useMediaQuery(mediaQueries.mobile, false, mediaQueryOptions);
}

export function useIsDesktop() {
  return useMediaQuery(mediaQueries.desktop, false, mediaQueryOptions);
}

export function useIsTabletUp() {
  return useMediaQuery(mediaQueries.tabletUp, false, mediaQueryOptions);
}
