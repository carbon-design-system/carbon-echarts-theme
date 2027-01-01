import type { EChartsOption } from 'echarts'
import { magenta70, cyan70 } from '@carbon/colors'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarData as data } from '../../datasets/bar'

// colors overrides the palette for the named groups, like Carbon Charts color.scale.
export const option: EChartsOption = createBarOptions(data, {
  colors: { Qty: magenta70, Misc: cyan70 },
})
