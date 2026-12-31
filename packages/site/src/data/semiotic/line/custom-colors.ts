import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'
import { magenta70, cyan70, purple60, gray30 } from '@carbon/colors'

export { lineData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
  colors: {
    'Dataset 1': magenta70,
    'Dataset 2': cyan70,
    'Dataset 3': purple60,
    'Dataset 4': gray30,
  },
}
