import type { EChartsOption } from 'echarts'
import { orange20 } from '@carbon/colors'
import { createGaugeOptions } from '@carbon/echarts-theme/presets'
import { gaugeDataNoDelta as data } from '../../datasets/gauge'

export const option: EChartsOption = createGaugeOptions(data, {
  unit: '%',
  type: 'full',
  customColor: orange20,
})
