export const BREAKPOINTS = {
  mobileMin: 320,
  mobileMax: 767,
  tabletMin: 768,
  tabletMax: 1279,
  desktopMin: 1280,
} as const;

/** Mantine: base = mobile, sm = tablet+, md = desktop+ */
export const mediaQueries = {
  mobile: `(max-width: ${BREAKPOINTS.mobileMax}px)`,
  tablet: `(min-width: ${BREAKPOINTS.tabletMin}px) and (max-width: ${BREAKPOINTS.tabletMax}px)`,
  desktop: `(min-width: ${BREAKPOINTS.desktopMin}px)`,
  tabletUp: `(min-width: ${BREAKPOINTS.tabletMin}px)`,
  belowDesktop: `(max-width: ${BREAKPOINTS.tabletMax}px)`,
} as const;
