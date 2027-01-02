import { useEffect, useMemo, useRef } from 'react'
import { ChoroplethMap, type ChoroplethMapProps } from 'semiotic/geo'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey } from '@carbon/echarts-theme'
import {
  createChoroplethProps,
  createSemioticTheme,
  type ChoroplethPresetOptions,
  type ChoroplethRow,
  type CarbonSemioticTheme,
  type SemioticChoroplethProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'
import { worldGeoJson } from '../data/geo/world'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic =
  SemioticChoroplethProps<GeoJSON.Feature> extends ChoroplethMapProps ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonChoroplethMapProps extends Omit<
  ChoroplethPresetOptions<GeoJSON.Feature>,
  'areas' | 'themeKey'
> {
  data: ChoroplethRow[]
  /** Map regions. Default: the Natural Earth 110m world countries Carbon Charts draws. */
  areas?: GeoJSON.Feature[]
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Choropleth'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `ChoroplethMap` + Carbon toolbar.
 */
export function CarbonChoroplethMap({
  data,
  areas = worldGeoJson.features,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  nameProperty,
  pairing,
  colors,
  diverging,
  divergingPairing,
  colorDomainMin,
  colorDomainMax,
  roam,
  showLegend,
  legendLabel,
  description,
  summary,
  width,
  height,
}: CarbonChoroplethMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createChoroplethProps(data, {
        areas,
        title,
        nameProperty,
        pairing,
        colors,
        diverging,
        divergingPairing,
        colorDomainMin,
        colorDomainMax,
        roam,
        showLegend,
        legendLabel,
        description,
        summary,
        width,
        height,
        themeKey: theme,
      }),
    [
      data,
      areas,
      title,
      nameProperty,
      pairing,
      colors,
      diverging,
      divergingPairing,
      colorDomainMin,
      colorDomainMax,
      roam,
      showLegend,
      legendLabel,
      description,
      summary,
      width,
      height,
      theme,
    ],
  )
  // The toolbar's table lists the rows that were passed in, not the merged map features.
  const tableRows = useMemo(() => data.map(({ name, value }) => ({ name, value })), [data])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      {
        type: 'choropleth',
        data: tableRows,
        backgroundColor: tokens[theme].background,
      },
      { title: toolbarTitle ?? title ?? 'Choropleth' },
    )
    return () => handle.destroy()
  }, [tableRows, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <ChoroplethMap {...props} />
      </ThemeProvider>
    </div>
  )
}
