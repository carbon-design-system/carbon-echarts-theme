import { useEffect, useMemo, useRef } from 'react'
import { SankeyDiagram, type SankeyDiagramProps } from 'semiotic/network'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey } from '@carbon/echarts-theme'
import {
  createAlluvialProps,
  createSemioticTheme,
  type AlluvialNodeDatum,
  type AlluvialPresetOptions,
  type AlluvialRow,
  type CarbonSemioticTheme,
  type SemioticAlluvialProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Type-drift guards: structural types declared in theme package are validated against Semiotic
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic =
  SemioticAlluvialProps extends SankeyDiagramProps<AlluvialNodeDatum, AlluvialRow> ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonAlluvialChartProps extends Omit<AlluvialPresetOptions, 'themeKey'> {
  data: AlluvialRow[]
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Alluvial chart'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `SankeyDiagram` + Carbon toolbar.
 */
export function CarbonAlluvialChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  description,
  summary,
  orientation,
  nodeAlign,
  nodeWidth,
  nodePadding,
  colors,
  monochrome,
  width,
  height,
}: CarbonAlluvialChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createAlluvialProps(data, {
        title,
        description,
        summary,
        orientation,
        nodeAlign,
        nodeWidth,
        nodePadding,
        colors,
        monochrome,
        width,
        height,
        themeKey: theme,
      }),
    [
      data,
      title,
      description,
      summary,
      orientation,
      nodeAlign,
      nodeWidth,
      nodePadding,
      colors,
      monochrome,
      width,
      height,
      theme,
    ],
  )

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      { type: 'sankey', data, backgroundColor: tokens[theme].background },
      { title: toolbarTitle ?? title ?? 'Alluvial chart' },
    )
    return () => handle.destroy()
  }, [data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <SankeyDiagram {...props} />
      </ThemeProvider>
    </div>
  )
}
