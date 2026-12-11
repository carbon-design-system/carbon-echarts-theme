// ── Engine-neutral common tokens, palettes, and transforms ───────────────────
export { tokens } from './tokens'
export type { ThemeKey, CarbonChartTokens } from './tokens'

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
} from './palettes'
export type { CarbonPalettes, CarbonSequentialPalette, CarbonDivergingPalette } from './palettes'

export {
  pickColors,
  groupByGroup,
  groupSparse,
  sunburstPalette,
  pillLabel,
  carbonWhite as colorWhite,
  carbonBlack as colorBlack,
} from './transform'
export type {
  ChartTabularData,
  ChartTabularDatum,
  GroupedSeries,
  GroupedSeriesDatum,
  TransformResult,
} from './transform'

export { showSkeleton, getSkeletonTokens, createSkeletonCSS, skeletonCSS } from './skeleton'
export type { SkeletonTokens } from './skeleton'

export { IBM_PLEX_FONT_FAMILY, IBM_PLEX_FONT_FAMILY_CONDENSED } from './font'

// ── ECharts theme objects ─────────────────────────────────────────────────────
export { carbonWhite, carbonG10, carbonG90, carbonG100, buildTheme } from './echarts/themes'

// ── ECharts registration helper ───────────────────────────────────────────────
export { registerCarbonThemes, THEME_NAMES } from './echarts/register'
export type { EChartsNamespace, CarbonThemeName } from './echarts/register'
