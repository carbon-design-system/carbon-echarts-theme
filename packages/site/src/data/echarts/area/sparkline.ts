import type { EChartsOption } from 'echarts'
import { createSparklineOptions } from '@carbon/echarts-theme/presets'
import { areaSparkLineData as data } from '../../datasets/area'

export const option: EChartsOption = createSparklineOptions(data, {
  area: true,
  timeSeries: true,
})
