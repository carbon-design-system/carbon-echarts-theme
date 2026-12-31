import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesDualAxesRowsData as data } from '../../datasets/line'

// Rainfall series goes on the secondary (right) Y axis.
export const option: EChartsOption = createTimeSeriesLineOptions(data, {
  smooth: true,
  secondaryGroups: ['Rainfall'],
})
