import type { ChoroplethPresetOptions } from '@carbon/echarts-theme/semiotic'

export { choroplethMissingData as data } from '../../datasets/choropleth'

// Countries omitted from `data` are drawn in the no-data colour (Carbon `layerAccent01`).
export const options: Omit<ChoroplethPresetOptions, 'areas' | 'themeKey'> = {
  title: 'Missing data',
  pairing: 1,
}
