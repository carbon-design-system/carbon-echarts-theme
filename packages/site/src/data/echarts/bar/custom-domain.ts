import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarData as data } from '../../datasets/bar'

// yDomain clamps the value axis, like Carbon Charts axes.left.domain.
export const option: EChartsOption = createBarOptions(data, { yDomain: [-100000, 100000] })
