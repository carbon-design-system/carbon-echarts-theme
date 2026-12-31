import type { EChartsOption } from 'echarts'
import { magenta70, cyan70, purple60, gray30 } from '@carbon/colors'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineData as data } from '../../datasets/line'

export const option: EChartsOption = createLineOptions(data, {
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
  colorScale: {
    'Dataset 1': magenta70,
    'Dataset 2': cyan70,
    'Dataset 3': purple60,
    'Dataset 4': gray30,
  },
})
