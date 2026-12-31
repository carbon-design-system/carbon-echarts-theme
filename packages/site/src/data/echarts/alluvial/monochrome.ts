import type { EChartsOption } from 'echarts'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialMonochromeData as data } from '../../datasets/alluvial'

/** Single-colour nodes and links, with Carbon's `nodePadding: 33`. */
export const option: EChartsOption = createAlluvialOptions(data, {
  monochrome: true,
  nodePadding: 33,
})
