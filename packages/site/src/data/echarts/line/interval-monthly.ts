import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineIntervalMonthlyData as data } from '../../datasets/line'

export const option: EChartsOption = createTimeSeriesLineOptions(data)
