import type { EChartsOption } from 'echarts'
import { createMeterOptions } from '@carbon/echarts-theme/presets'
import { propMeterData as data } from '../../datasets/gauge'

export const option: EChartsOption = createMeterOptions(data, {
  proportional: true,
  total: 2000,
  unit: 'GB',
  peak: 1800,
  statusRanges: [
    { range: [0, 800], status: 'success' },
    { range: [800, 1800], status: 'warning' },
    { range: [1800, 2000], status: 'danger' },
  ],
})
