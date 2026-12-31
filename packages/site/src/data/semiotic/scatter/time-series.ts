import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesData as data } from '../../datasets/line'

export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2019 Annual Sales Figures',
}
