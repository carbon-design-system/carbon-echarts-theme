import type { EChartsOption } from 'echarts'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialMultipleCategoriesData as data } from '../../datasets/alluvial'

/** Titanic survival: class, sex, age and survival as four stages. */
export const option: EChartsOption = createAlluvialOptions(data)
