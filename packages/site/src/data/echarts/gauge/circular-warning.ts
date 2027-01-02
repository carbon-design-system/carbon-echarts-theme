import type { EChartsOption } from 'echarts'
import { createGaugeOptions } from '@carbon/echarts-theme/presets'
import { gaugeData as data } from '../../datasets/gauge'

const delta = data.find((d) => d.group === 'delta')?.value

export const option: EChartsOption = createGaugeOptions(data, {
  unit: '%',
  type: 'full',
  status: 'warning',
  delta,
})
