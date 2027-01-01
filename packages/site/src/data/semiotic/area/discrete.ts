import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaDiscreteData as data } from '../../datasets/area'

export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
