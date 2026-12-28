"use client";

import { createTheme } from "@mantine/core";
import { BREAKPOINTS } from "@/src/app/constants/breakpoints";

export const appTheme = createTheme({
  primaryColor: "teal",
  defaultRadius: "md",
  headings: {
    fontWeight: "600",
  },
  breakpoints: {
    xs: `${BREAKPOINTS.mobileMin}px`,
    sm: `${BREAKPOINTS.tabletMin}px`,
    md: `${BREAKPOINTS.desktopMin}px`,
  },
});
