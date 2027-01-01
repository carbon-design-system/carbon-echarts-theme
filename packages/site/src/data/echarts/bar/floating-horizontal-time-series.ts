import type { EChartsOption } from 'echarts'
import { createFloatingBarOptions } from '@carbon/echarts-theme/presets'
import { floatingHorizontalTimeSeriesData as data } from '../../datasets/bar'

// value is a [base, end] tuple, the Carbon Charts floating data format.
export const option: EChartsOption = createFloatingBarOptions(data, { horizontal: true })
