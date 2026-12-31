import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineIntervalHourlyData as data } from '../../datasets/line'

// Carbon Charts sets custom hourly tick formats via `timeScale.timeIntervalFormats`; ECharts formats time-axis ticks adaptively, so there is no equivalent option.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
