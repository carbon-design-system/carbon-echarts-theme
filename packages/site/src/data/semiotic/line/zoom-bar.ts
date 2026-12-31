import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesZoomBarData as data } from '../../datasets/line'

// Carbon Charts' `zoomBar` maps to Semiotic's MinimapChart: a brushable overview under the chart.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: '2019 Annual Sales Figures',
  yLabel: 'Conversion rate',
  zoomBar: true,
}
