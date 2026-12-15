/**
 * ECharts equivalents for the Bubble chart page.
 *
 * Carbon test order (5 test examples):
 *  [0] Bubble (linear)                   — sales/profit x/y, surplus = size
 *  [1] Bubble (always ruler tooltip)     — time series, value/surplus
 *  [2] Bubble (time series)              — time series, value/surplus
 *  [3] Bubble (discrete)                 — key/value/surplus, 4 datasets
 *  [4] Bubble (dual discrete axes)       — product/problem discrete x/y, value = size
 */
import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import {
  linearData,
  bubbleTimeSeriesData as timeSeriesData,
  discreteData,
  dualDiscreteData,
} from '../datasets/bubble'

export { linearData, timeSeriesData, discreteData, dualDiscreteData }

export const bubbleLinear: EChartsOption = createBubbleOptions(linearData, {
  sizeField: 'surplus',
  xAxisName: 'No. of employees',
  yAxisName: 'Annual sales',
})
export const bubbleTimeSeries: EChartsOption = createBubbleOptions(timeSeriesData, {
  timeSeries: true,
  sizeField: 'surplus',
  xAxisName: '2023 Annual Sales Figures',
})
export const bubbleDiscrete: EChartsOption = createBubbleOptions(discreteData, {
  sizeField: 'surplus',
  xAxisName: '2023 Annual Sales Figures',
})
export const bubbleDualDiscrete: EChartsOption = createBubbleOptions(dualDiscreteData, {
  sizeField: 'value',
  dualDiscrete: { xField: 'problem', yField: 'product' },
  xAxisName: 'Problems',
  yAxisName: 'Products',
})
