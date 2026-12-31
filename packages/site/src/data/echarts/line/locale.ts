import type { EChartsOption } from 'echarts'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesFrenchLocaleData as data } from '../../datasets/line'

// Note: ECharts time axis uses browser locale; no per-chart locale API.
export const option: EChartsOption = createLineOptions(data, {
  timeSeries: true,
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
})
