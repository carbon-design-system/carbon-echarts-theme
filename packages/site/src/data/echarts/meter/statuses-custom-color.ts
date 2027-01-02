import type { EChartsOption } from 'echarts'
import { magenta70 } from '@carbon/colors'
import { createMeterOptions } from '@carbon/echarts-theme/presets'
import { meterData as data } from '../../datasets/gauge'

export const option: EChartsOption = createMeterOptions(data, {
  total: 100,
  peak: 70,
  barColor: magenta70,
  statusRanges: [
    { range: [0, 40], status: 'success' },
    { range: [40, 60], status: 'warning' },
    { range: [60, 100], status: 'danger' },
  ],
})
