import { useEffect, useMemo, useRef, type ComponentProps } from 'react'
import { BoxPlot } from 'semiotic/ordinal'
import type { SemioticTheme } from 'semiotic'
import { ThemeProvider } from 'semiotic/themes/react'
import { tokens, type ThemeKey, type ChartTabularData } from '@carbon/echarts-theme'
import {
  createBoxplotProps,
  createSemioticTheme,
  type BoxplotPresetOptions,
  type BoxplotRow,
  type CarbonSemioticTheme,
  type SemioticBoxplotProps,
} from '@carbon/echarts-theme/semiotic'
import { createChartToolbar } from '@carbon/echarts-toolbar/vanilla'

// Semiotic does not export `BoxPlotProps`, so take it from the component.
type BoxPlotProps = ComponentProps<typeof BoxPlot<BoxplotRow>>

// Type-drift guards: the theme package declares structural types so it needs no
// `semiotic` dependency. These fail to compile if Semiotic's types diverge.
type _ThemeMatchesSemiotic = CarbonSemioticTheme extends SemioticTheme ? true : never
type _PropsMatchSemiotic = SemioticBoxplotProps extends BoxPlotProps ? true : never
const _typeChecks: [_ThemeMatchesSemiotic, _PropsMatchSemiotic] = [true, true]
void _typeChecks

export interface CarbonBoxplotChartProps extends Omit<BoxplotPresetOptions, 'themeKey'> {
  data: ChartTabularData
  /** Carbon theme. Default `'white'`. */
  theme?: ThemeKey
  /** Show the Carbon toolbar (table, fullscreen, export). Default `true`. */
  toolbar?: boolean
  /** Title used by the toolbar (export file names). Defaults to `title`, then `'Boxplot'`. */
  toolbarTitle?: string
}

/**
 * Convenience wrapper: Carbon-themed Semiotic `BoxPlot` + Carbon toolbar.
 * Adopters who want full control can instead compose `ThemeProvider`,
 * `createSemioticTheme`, `createBoxplotProps` and `createChartToolbar` themselves.
 */
export function CarbonBoxplotChart({
  data,
  theme = 'white',
  toolbar = true,
  toolbarTitle,
  title,
  horizontal,
  valueFormatter,
  description,
  summary,
  color,
  width,
  height,
}: CarbonBoxplotChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const semioticTheme = useMemo(() => createSemioticTheme(theme), [theme])
  const props = useMemo(
    () =>
      createBoxplotProps(data, {
        title,
        horizontal,
        valueFormatter,
        description,
        summary,
        color,
        width,
        height,
        themeKey: theme,
      }),
    [data, title, horizontal, valueFormatter, description, summary, color, width, height, theme],
  )

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || !toolbar) return
    const handle = createChartToolbar(
      wrap,
      { type: 'boxplot', data: props.data, backgroundColor: tokens[theme].background },
      { title: toolbarTitle ?? title ?? 'Boxplot' },
    )
    return () => handle.destroy()
  }, [props.data, title, toolbarTitle, toolbar, theme])

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <ThemeProvider theme={semioticTheme}>
        <BoxPlot {...props} />
      </ThemeProvider>
    </div>
  )
}
