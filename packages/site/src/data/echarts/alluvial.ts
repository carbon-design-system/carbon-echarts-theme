/**
 * ECharts equivalents for the Alluvial / Sankey chart page.
 * Data mirrors packages/site/src/data/carboncharts/alluvial.ts exactly.
 */
import type { EChartsOption } from 'echarts'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import {
  red60,
  yellow50,
  green60,
  magenta50,
  teal40,
  cyan50,
  purple50,
  teal50,
  red50,
  magenta60,
  green30,
} from '@carbon/colors'

import {
  alluvialData as basicData,
  alluvialMultipleCategoriesData as multiCategoryData,
  alluvialMonochromeData as monochromeData,
  alluvialAlignedData as alignedData,
} from '../datasets/alluvial'

export { basicData, multiCategoryData, monochromeData, alignedData }

// ── Gradient color scale — matches Carbon Charts optionsGradient.color.scale ──
// All values are Carbon design tokens from @carbon/colors (imported at top of file).
// Note: the Carbon Charts storybook used '#ee538b' for Page Header which is not
// a valid Carbon token (off by one digit from magenta50 #ee5396); corrected here.
const gradientColors: Record<string, string> = {
  Cards: red60,
  'About Modal': yellow50,
  'Create Flow': green60,
  'Page Header': magenta50,
  Notifications: teal40,
  'Data and AI, AI Apps': cyan50,
  'Data and AI, Info Architecture': purple50,
  Security: teal50,
  Automation: red50,
  'Public Cloud': green60,
}

// Custom colors — keys A/B/C don't match any nodes in basicData,
// so both Carbon Charts and ECharts render with their default auto-palette.
// Values: magenta60 (#d02670), teal40 (#08bdba), green30 (#6fdc8c)
const customColors: Record<string, string> = {
  A: magenta60,
  B: teal40,
  C: green30,
}

// ── Exports ────────────────────────────────────────────────────────────────────

/** [0] Basic alluvial — auto-palette node colours */
export const alluvialBasic: EChartsOption = createAlluvialOptions(basicData)

/** [1] Gradient — links blend from source colour to target colour.
 *  Colors match the Carbon Charts storybook's explicit color.scale overrides.
 *  gradient: true alone is sufficient when auto-palette colors are acceptable. */
export const alluvialGradient: EChartsOption = createAlluvialOptions(basicData, {
  gradient: true,
  colors: gradientColors, // optional: overrides auto-palette with storybook-matching colors
})

/** [2] Multiple categories — Titanic survival dataset */
export const alluvialMultiCategory: EChartsOption = createAlluvialOptions(multiCategoryData)

/** [3] Monochrome with custom node padding — single-colour palette, nodePadding: 33 */
export const alluvialMonochrome: EChartsOption = createAlluvialOptions(monochromeData, {
  monochrome: true,
  nodePadding: 33,
})

/** [4] Aligned nodes — left node alignment, 3-column flow */
export const alluvialAligned: EChartsOption = createAlluvialOptions(alignedData, {
  nodeAlign: 'left',
})

/** [5] Custom colours — uses basicData matching Carbon Charts optionsCustomColors.
 *  The color scale keys (A/B/C) don't match any node names in basicData, so
 *  both Carbon Charts and ECharts render with their default auto-palette. */
export const alluvialCustomColors: EChartsOption = createAlluvialOptions(basicData, {
  colors: customColors,
})
