import type { DonutPresetOptions } from '@carbon/echarts-theme/semiotic'

export { donutDataMapsTo as data } from '../../datasets/donut'

// Carbon's `pie.valueMapsTo: 'count'`.
export const options: Omit<DonutPresetOptions, 'themeKey'> = {
  valueMapsTo: 'count',
}
