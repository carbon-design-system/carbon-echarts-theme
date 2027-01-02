import type { ChoroplethPresetOptions } from '@carbon/echarts-theme/semiotic'

export { choroplethData as data } from '../../datasets/choropleth'

// `areas` (the map regions) comes from the chart wrapper. pairing: 1 = purple (default),
// 2 = blue, 3 = cyan, 4 = teal. Mirrors Carbon Charts `color.pairing.option`.
export const options: Omit<ChoroplethPresetOptions, 'areas' | 'themeKey'> = {
  title: 'Geo data',
  pairing: 1,
}
