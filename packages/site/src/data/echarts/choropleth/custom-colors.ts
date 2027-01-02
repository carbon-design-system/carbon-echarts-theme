import type { EChartsOption } from 'echarts'
import { blue60, red20, gray50 } from '@carbon/colors'
import { createChoroplethOptions } from '@carbon/echarts-theme/presets'
import { choroplethData as data } from '../../datasets/choropleth'

// Register the world map once at app startup, before rendering:
//   import { feature } from 'topojson-client'
//   echarts.registerMap('world', feature(worldTopoJson, worldTopoJson.objects.countries))

// `colors` mirrors Carbon Charts `color.gradient.colors`.
export const option: EChartsOption = createChoroplethOptions(data, {
  title: 'Custom colors',
  colors: [blue60, red20, gray50],
})
