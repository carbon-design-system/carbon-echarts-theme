import type { ChartTabularData } from '@carbon/echarts-theme'

export const gaugeData: ChartTabularData = [
  { group: 'value', value: 42 },
  { group: 'delta', value: -13.37 },
]

export const gaugeDataNoDelta: ChartTabularData = [{ group: 'value', value: 67 }]

export const meterData: ChartTabularData = [{ group: 'Dataset 1', value: 56 }]

export const propMeterData: ChartTabularData = [
  { group: 'emails', value: 202 },
  { group: 'photos', value: 654 },
  { group: 'text messages', value: 723 },
  { group: 'other', value: 120 },
]
