// ── Shared tokens, palettes, transforms, and skeleton (re-exported for single-subpath DX) ─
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
export {
  pickColors,
  groupByGroup,
  groupSparse,
  sunburstPalette,
  pillLabel,
  carbonWhite as colorWhite,
  carbonBlack as colorBlack,
} from '../transform'
export type {
  ChartTabularData,
  ChartTabularDatum,
  GroupedSeries,
  GroupedSeriesDatum,
  TransformResult,
} from '../transform'
export { showSkeleton, getSkeletonTokens, createSkeletonCSS, skeletonCSS } from '../skeleton'
export { IBM_PLEX_FONT_FAMILY, IBM_PLEX_FONT_FAMILY_CONDENSED } from '../font'

// ── Themes ────────────────────────────────────────────────────────────────────
export { createSemioticTheme, colorSchemeFor } from './themes'
export type { CarbonSemioticTheme } from './themes'

export type {
  SemioticCurve,
  SemioticLegendInteraction,
  SemioticLegendPosition,
  SemioticThresholdDef,
} from './types'

export {
  createBarProps,
  createLineProps,
  createStepLineProps,
  createTimeSeriesLineProps,
  createHeatmapProps,
} from './presets'
export type {
  BarPresetOptions,
  BarRow,
  SemioticBarProps,
  LinePresetOptions,
  LineRow,
  SemioticLineProps,
  HeatmapPresetOptions,
  HeatmapRow,
  SemioticHeatmapProps,
} from './presets'
