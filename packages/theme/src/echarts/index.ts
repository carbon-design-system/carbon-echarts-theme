// ── Shared tokens, palettes, and skeleton (re-exported for single-subpath DX) ─
export { tokens } from '../tokens'
export type { ThemeKey, CarbonChartTokens } from '../tokens'
export {
  palettesLight,
  palettesDark,
  lightCategorical,
  darkCategorical,
  sequentialPurple,
  sequentialBlue,
  sequentialCyan,
  sequentialTeal,
  divergingRedCyan,
  divergingPurpleTeal,
  alertColors,
} from '../palettes'
export type { CarbonPalettes, CarbonSequentialPalette, CarbonDivergingPalette } from '../palettes'
export { showSkeleton, getSkeletonTokens, createSkeletonCSS, skeletonCSS } from '../skeleton'

// ── Themes ────────────────────────────────────────────────────────────────────
export {
  buildTheme,
  carbonWhite,
  carbonG10,
  carbonG90,
  carbonG100,
  IBM_PLEX_FONT_FAMILY,
  IBM_PLEX_FONT_FAMILY_CONDENSED,
} from './themes'

// ── Registration helper ───────────────────────────────────────────────────────
export { registerCarbonThemes, THEME_NAMES } from './register'
export type { EChartsNamespace, CarbonThemeName } from './register'

// ── Presets ───────────────────────────────────────────────────────────────────
export * from './presets'
