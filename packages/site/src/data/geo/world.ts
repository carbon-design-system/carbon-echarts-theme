import { feature } from 'topojson-client'
import worldTopoJsonRaw from '../carboncharts/topojson-110-data.json'

/**
 * Natural Earth 110m countries: the same boundaries `@carbon/charts` draws. The topology is
 * converted to GeoJSON once, the way Carbon Charts' `geo-projection.ts` does. Region names are in
 * `properties.NAME`, which the choropleth datasets' `name` field matches.
 */
const topology = worldTopoJsonRaw as any

export const worldGeoJson = feature(topology, topology.objects.countries)
