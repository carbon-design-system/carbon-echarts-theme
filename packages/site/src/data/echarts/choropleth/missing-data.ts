import type { EChartsOption } from 'echarts'
import { createChoroplethOptions } from '@carbon/echarts-theme/presets'
import { choroplethMissingData as data } from '../../datasets/choropleth'

// Register the world map once at app startup, before rendering:
//   import { feature } from 'topojson-client'
//   echarts.registerMap('world', feature(worldTopoJson, worldTopoJson.objects.countries))

// Countries omitted from `data` are drawn in the map's no-data colour.
export const option: EChartsOption = createChoroplethOptions(data, {
  title: 'Missing data',
  pairing: 1,
})
