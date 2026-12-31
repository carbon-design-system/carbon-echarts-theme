import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineIntervalDailyData as data } from '../../datasets/line'

// Carbon Charts' `timeScale.showDayName` has no ECharts equivalent; tick labels use ECharts' adaptive time formatting.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
