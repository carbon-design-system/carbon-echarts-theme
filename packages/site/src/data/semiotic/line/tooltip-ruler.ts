import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesData as data } from '../../datasets/line'

// Carbon Charts' `tooltip.alwaysShowRulerTooltip` has no Semiotic equivalent; the tooltip appears on hover.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
