import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaTimeSeriesData as data } from '../../datasets/area'

// Semiotic has no equivalent of Carbon Charts' `tooltip.alwaysShowRulerTooltip`: the tooltip only
// shows on hover, so this renders as the standard time-series area.
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
