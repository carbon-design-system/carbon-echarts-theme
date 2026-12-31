import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { scatterDiscreteData as data } from '../../datasets/scatter'

export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  xLabel: '2019 Annual Sales Figures',
}
