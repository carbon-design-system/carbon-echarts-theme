import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarTimeSeriesDenseData as data } from '../../datasets/bar'

// Carbon formats ticks and tooltips in Turkish (tr-TR) and caps the bar width at 200px.
export const option: EChartsOption = createBarOptions(data, { xField: 'date', locale: 'tr-TR' })
