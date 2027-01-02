import type { EChartsOption } from 'echarts'
import { createMeterOptions } from '@carbon/echarts-theme/presets'
import { propMeterData as data } from '../../datasets/gauge'

export const option: EChartsOption = createMeterOptions(data, {
  proportional: true,
  total: 2000,
  unit: 'MB',
})
