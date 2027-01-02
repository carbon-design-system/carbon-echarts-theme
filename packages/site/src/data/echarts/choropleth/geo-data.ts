import type { EChartsOption } from 'echarts'
import { createChoroplethOptions } from '@carbon/echarts-theme/presets'
import { choroplethData as data } from '../../datasets/choropleth'

// Register the world map once at app startup, before rendering:
//   import { feature } from 'topojson-client'
//   echarts.registerMap('world', feature(worldTopoJson, worldTopoJson.objects.countries))
// `name` must match the `NAME` property of the GeoJSON features.

// pairing: 1 = purple (default), 2 = blue, 3 = cyan, 4 = teal. Mirrors `color.pairing.option`.
export const option: EChartsOption = createChoroplethOptions(data, {
  title: 'Geo data',
  pairing: 1,
})
