import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineIntervalAllPrimaryData as data } from '../../datasets/line'

// Carbon Charts' `timeScale.addSpaceOnEdges` has no ECharts equivalent.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
