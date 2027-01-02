import {
  divergingPurpleTeal,
  divergingRedCyan,
  sequentialBlue,
  sequentialCyan,
  sequentialPurple,
  sequentialTeal,
} from '../palettes'
import { tokens, type ThemeKey } from '../tokens'
import type { ChoroplethDivergingOption, ChoroplethPairingOption } from '../presets/choropleth'

/** One row of choropleth data. `name` is matched against a property of each map feature. */
export interface ChoroplethRow {
  name: string
  value: number
}

/**
 * Structural subset of a GeoJSON `Feature`, so this package does not depend on
 * `@types/geojson`. Semiotic's `areas` prop takes `GeoJSON.Feature[]`.
 */
export interface SemioticGeoFeature {
  type: 'Feature'
  properties: Record<string, unknown> | null
  geometry: unknown
}

export interface ChoroplethPresetOptions<F extends SemioticGeoFeature = SemioticGeoFeature> {
  /** Map regions, one GeoJSON feature per region (for example `feature(topology, objects).features`). */
  areas: F[]
  /** Chart title text */
  title?: string
  /**
   * The feature property to match `data[].name` against. Must match the key used in your
   * boundary file (e.g. `'NAME'` for Natural Earth). Default `'NAME'`.
   */
  nameProperty?: string
  /**
   * Sequential palette, mirrors Carbon Charts `color.pairing.option`:
   * 1 = purple (default), 2 = blue, 3 = cyan, 4 = teal. Ignored when `diverging` or `colors` is set.
   */
  pairing?: ChoroplethPairingOption
  /** Explicit colour ramp, mirrors Carbon Charts `color.gradient.colors`. Takes precedence over `pairing`. */
  colors?: string[]
  /** Use a diverging scale centred at zero. */
  diverging?: boolean
  /** Diverging palette: 1 = red to cyan (default), 2 = purple to teal. Only used when `diverging` is true. */
  divergingPairing?: ChoroplethDivergingOption
  /** Explicit minimum of the colour scale. Defaults to the data minimum. */
  colorDomainMin?: number
  /** Explicit maximum of the colour scale. Defaults to the data maximum. */
  colorDomainMax?: number
  /** Allow panning and zooming the map. Default `true` (as in the ECharts preset). */
  roam?: boolean
  /** Show the colour legend. Default `true`. */
  showLegend?: boolean
  /** Label above the colour legend. Default `'Value'`. */
  legendLabel?: string
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Carbon theme key. Sets the fill of regions without data. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
}

/**
 * Structural subset of Semiotic's `ChoroplethMapProps`.
 * Declared locally so this package does not depend on `semiotic`.
 */
export interface SemioticChoroplethProps<F extends SemioticGeoFeature = SemioticGeoFeature> {
  /** The input features, each carrying its matched row's value as `properties.value`. */
  areas: F[]
  valueAccessor: 'value'
  projection: 'equirectangular'
  zoomable: boolean
  showLegend: boolean
  legendPosition: 'right'
  enableHover: boolean
  title?: string
  description?: string
  summary?: string
  responsiveWidth?: boolean
  width?: number
  height?: number
  frameProps: {
    /** Fill per region: the Carbon ramp colour, or the no-data colour when a region has no value. */
    areaStyle: (feature: F) => {
      fill: string
      stroke: string
      strokeWidth: number
      fillOpacity: number
    }
    /** Gradient legend drawn with the same Carbon ramp. Omitted when `showLegend` is false. */
    legend?: {
      gradient: {
        colorFn: (value: number) => string
        domain: [number, number]
        label: string
      }
    }
  }
}

const SEQUENTIAL: Record<ChoroplethPairingOption, readonly string[]> = {
  1: sequentialPurple,
  2: sequentialBlue,
  3: sequentialCyan,
  4: sequentialTeal,
}

const DIVERGING: Record<ChoroplethDivergingOption, readonly string[]> = {
  1: divergingRedCyan,
  2: divergingPurpleTeal,
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ]
}

/**
 * Linear blend between evenly spaced colour stops, the way ECharts' continuous `visualMap`
 * does. `t` is clamped to [0, 1].
 */
function rampColor(stops: readonly string[], t: number): string {
  if (stops.length === 1) return stops[0]
  const pos = Math.min(Math.max(t, 0), 1) * (stops.length - 1)
  const i = Math.min(Math.floor(pos), stops.length - 2)
  const f = pos - i
  const a = hexToRgb(stops[i])
  const b = hexToRgb(stops[i + 1])
  const [r, g, bl] = a.map((c, k) => Math.round(c + (b[k] - c) * f))
  return `rgb(${r}, ${g}, ${bl})`
}

/**
 * Semiotic counterpart of `createChoroplethOptions`. Merges `{ name, value }` rows into the map
 * features and returns props for Semiotic's `ChoroplethMap` (`semiotic/geo`).
 *
 * Semiotic's `colorScheme` only accepts a d3 scheme name, so the Carbon ramp is applied through
 * `frameProps.areaStyle` and `frameProps.legend`. Regions with no matching row are drawn in the
 * Carbon `layerAccent01` token.
 */
export function createChoroplethProps<F extends SemioticGeoFeature>(
  data: ChoroplethRow[],
  opts: ChoroplethPresetOptions<F>,
): SemioticChoroplethProps<F> {
  const {
    areas,
    nameProperty = 'NAME',
    pairing = 1,
    colors,
    diverging = false,
    divergingPairing = 1,
    roam = true,
    themeKey = 'white',
  } = opts

  const valueByName = new Map<string, number>()
  for (const d of data) {
    if (typeof d.value === 'number' && Number.isFinite(d.value)) valueByName.set(d.name, d.value)
  }

  const values = [...valueByName.values()]
  const dataMin = values.length > 0 ? Math.min(...values) : 0
  const dataMax = values.length > 0 ? Math.max(...values) : 100
  const absMax = Math.max(Math.abs(dataMin), Math.abs(dataMax))
  const min = opts.colorDomainMin ?? (diverging ? -absMax : dataMin)
  const max = opts.colorDomainMax ?? (diverging ? absMax : dataMax)

  // Colour ramp: explicit > diverging palette > sequential palette
  const ramp: readonly string[] =
    colors ?? (diverging ? DIVERGING[divergingPairing] : SEQUENTIAL[pairing])
  const span = max - min || 1
  const colorFn = (value: number) => rampColor(ramp, (value - min) / span)

  const t = tokens[themeKey]
  const noDataFill = t.layerAccent01

  const merged = areas.map((feature) => {
    const value = valueByName.get(String(feature.properties?.[nameProperty]))
    return value === undefined
      ? feature
      : { ...feature, properties: { ...feature.properties, value } }
  })

  const showLegend = opts.showLegend ?? true

  return {
    areas: merged,
    valueAccessor: 'value',
    projection: 'equirectangular',
    zoomable: roam,
    showLegend,
    legendPosition: 'right',
    enableHover: true,
    ...(opts.title ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
    frameProps: {
      areaStyle: (feature) => {
        const value = feature.properties?.value
        return {
          fill: typeof value === 'number' ? colorFn(value) : noDataFill,
          stroke: t.background,
          strokeWidth: 0.5,
          fillOpacity: 1,
        }
      },
      ...(showLegend && {
        legend: {
          gradient: {
            colorFn,
            domain: [min, max] as [number, number],
            label: opts.legendLabel ?? 'Value',
          },
        },
      }),
    },
  }
}
