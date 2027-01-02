import type { PiePresetOptions } from '@carbon/echarts-theme/semiotic'

export { pieDataMapsTo as data } from '../../datasets/pie'

// Carbon's `pie.valueMapsTo: 'count'`.
export const options: Omit<PiePresetOptions, 'themeKey'> = {
  valueMapsTo: 'count',
}
