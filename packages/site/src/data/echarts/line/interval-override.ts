import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineIntervalQuarterlyData as data } from '../../datasets/line'

// Carbon Charts' `timeScale.timeInterval` has no ECharts equivalent; tick labels use ECharts' adaptive time formatting.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
