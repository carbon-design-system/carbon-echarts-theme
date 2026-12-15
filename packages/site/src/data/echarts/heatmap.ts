/**
 * ECharts equivalents for the Heatmap chart page.
 * Data matches carboncharts/heatmap.ts exactly (letter × month).
 * Carbon axes: bottom=letter (x), left=month (y).
 *
 * Slot mapping:
 *  [0] basic heatmap
 *  [1] custom teal color range (quantize)
 *  [2] divergent (positive/negative values, diverging color scale)
 *  [3] missing data (sparse grid with null cells)
 *  [4] custom color domain (0–150)
 *  [5] axis order option
 */
import type { EChartsOption } from 'echarts'
import { createHeatmapOptions } from '@carbon/echarts-theme/presets'
import { sequentialTeal, divergingRedCyan } from '@carbon/echarts-theme'
import { data, positiveNegativeData, missingData } from '../datasets/heatmap'

export { data, positiveNegativeData, missingData }

export const heatmap: EChartsOption = createHeatmapOptions(data, {
  xAxisLabel: 'Letters',
  yAxisLabel: 'Months',
})

// Slot [1] — custom teal color range, matching Carbon's quantize legend example
// sequentialTeal[0] = white (lightest), sequentialTeal last = teal100 (darkest)
export const heatmapCustomColorRange: EChartsOption = createHeatmapOptions(data, {
  xAxisLabel: 'Letters',
  yAxisLabel: 'Months',
  colorRange: [sequentialTeal[0]!, sequentialTeal[sequentialTeal.length - 1]!],
})

// Diverging colors: red (negative) ↔ cyan (positive) matching Carbon Charts divergingRedCyan
// divergingRedCyan[0] = most negative (deep red), divergingRedCyan[16] = most positive (deep cyan)
const divergingNeg = divergingRedCyan[2]! // red60 — negative extreme
const divergingPos = divergingRedCyan[14]! // cyan50 — positive extreme

export const heatmapDivergent: EChartsOption = createHeatmapOptions(positiveNegativeData, {
  xAxisLabel: 'Letters',
  yAxisLabel: 'Months',
  diverging: true,
  divergingColors: [divergingNeg, divergingPos],
})

export const heatmapMissingData: EChartsOption = createHeatmapOptions(missingData, {
  xAxisLabel: 'Letters',
  yAxisLabel: 'Months',
})

// Slot [4] — custom color domain (0–150), extends visual scale beyond data range
export const heatmapCustomColorDomain: EChartsOption = createHeatmapOptions(data, {
  xAxisLabel: 'Letters',
  yAxisLabel: 'Months',
  colorRange: [sequentialTeal[0]!, sequentialTeal[sequentialTeal.length - 1]!],
  colorDomainMin: 0,
  colorDomainMax: 150,
})
