import type { EChartsOption } from 'echarts'
import { createMeterOptions } from '@carbon/echarts-theme/presets'
import { meterData as data } from '../../datasets/gauge'

export const option: EChartsOption = createMeterOptions(data, {
  total: 100,
  peak: 70,
})
