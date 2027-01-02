import type { EChartsOption } from 'echarts'
import { createMeterOptions } from '@carbon/echarts-theme/presets'
import { meterData as data } from '../../datasets/gauge'

export const option: EChartsOption = createMeterOptions(data, {
  total: 100,
  peak: 80,
  statusRanges: [
    { range: [0, 50], status: 'success' },
    { range: [50, 60], status: 'warning' },
    { range: [60, 100], status: 'danger' },
  ],
})
