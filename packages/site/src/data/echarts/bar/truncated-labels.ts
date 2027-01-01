import type { EChartsOption } from 'echarts'
import { createHorizontalBarOptions } from '@carbon/echarts-theme/presets'
import { longLabelData as data } from '../../datasets/bar'

// Long labels keep their start and end with an ellipsis in the middle, like Carbon's mid_line truncation.
export const option: EChartsOption = createHorizontalBarOptions(data, { truncateLabels: 120 })
