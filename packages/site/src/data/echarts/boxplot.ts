/**
 * ECharts equivalents for the Boxplot chart page.
 * Carbon boxplot uses raw observations per group/key.
 */
import type { EChartsOption } from 'echarts'
import { createBoxplotOptions } from '@carbon/echarts-theme/presets'

import { boxplotData as rawData } from '../datasets/boxplot'

export { rawData }

export const boxplotVertical: EChartsOption = createBoxplotOptions(rawData)
export const boxplotHorizontal: EChartsOption = createBoxplotOptions(rawData, { horizontal: true })
