import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { scatterLinearRowsData as data } from '../../datasets/scatter'

export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  xLabel: 'No. of employees',
  yLabel: 'Annual sales',
}
