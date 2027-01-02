import { blue60, red20, gray50 } from '@carbon/colors'
import type { ChoroplethPresetOptions } from '@carbon/echarts-theme/semiotic'

export { choroplethData as data } from '../../datasets/choropleth'

// `colors` mirrors Carbon Charts `color.gradient.colors`.
export const options: Omit<ChoroplethPresetOptions, 'areas' | 'themeKey'> = {
  title: 'Custom colors',
  colors: [blue60, red20, gray50],
}
