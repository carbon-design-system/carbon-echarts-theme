import React from 'react'
import type { EChartsOption } from 'echarts'
import { CompareECharts } from './CompareECharts'
import { CompareSemiotic } from './CompareSemiotic'
import { CompareShell } from './CompareShell'
import type { CarbonChartExample } from './CarbonChart'
import { CarbonLineChart } from '../semiotic/CarbonLineChart'

export type ExampleEngine = 'echarts' | 'semiotic'

// Source of every variant file under data/<engine>/<name>, loaded as raw text at build time.
const exampleSources = import.meta.glob(['../data/echarts/*/*.ts', '../data/semiotic/*/*.ts'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Eager JS-value imports of all variant modules (no ?raw — real exports).
const variantModules = import.meta.glob(['../data/echarts/*/*.ts', '../data/semiotic/*/*.ts'], {
  eager: true,
}) as Record<string, Record<string, unknown>>

function findVariantPath(
  paths: string[],
  engine: ExampleEngine,
  example: string,
  variant?: string,
): string | undefined {
  if (!variant) return undefined
  return paths.find(
    (path) => path.includes(`/data/${engine}/${example}/`) && path.endsWith(`/${variant}.ts`),
  )
}

function resolveOptionCode(engine: ExampleEngine, example: string, variant?: string): string {
  const key = findVariantPath(Object.keys(exampleSources), engine, example, variant)
  return key ? (exampleSources[key] ?? '') : ''
}

function getVariantModule(
  engine: ExampleEngine,
  example: string,
  variant?: string,
): Record<string, unknown> | undefined {
  const key = findVariantPath(Object.keys(variantModules), engine, example, variant)
  return key ? variantModules[key] : undefined
}

// Semiotic chart wrapper per example folder under data/semiotic.
const semioticCharts = { line: CarbonLineChart } as const

export interface ExampleEmbedProps {
  title: string
  /** Rendering engine for the primary chart. Default `'echarts'`. */
  engine?: ExampleEngine
  /** Folder name under `src/data/<engine>`, e.g. `line` */
  example: string
  /**
   * Variant slug — resolves the chart definition and its source from
   * `data/<engine>/<example>/<slug>.ts`. ECharts variants export `option`;
   * Semiotic variants export `data` and `options`.
   */
  variant?: string
  /** Carbon Charts equivalent for parity comparison */
  carbonExample?: CarbonChartExample
  /** Vanilla class name string, e.g. 'LineChart' */
  chartClass?: string
  /** Whether this is an extended chart (no Carbon Charts equivalent) */
  extended?: boolean
  /** Override height of the chart */
  height?: string
  /**
   * Why the engine cannot draw this example yet. Shows a banner and the Carbon Charts chart
   * instead of the engine chart; no variant file is needed.
   */
  unsupported?: string
  /** ECharts only: overlay the Carbon skeleton shimmer (Carbon Charts `data: { loading: true }`). */
  showLoading?: boolean
}

/**
 * Thin wrapper over CompareECharts / CompareSemiotic. Resolves the chart definition from
 * `data/<engine>/<name>/<variant>.ts` and passes that file's source to the code tabs
 * (and, for ECharts, to the StackBlitz launchers).
 */
export function ExampleEmbed({
  title,
  engine = 'echarts',
  example,
  variant,
  carbonExample,
  chartClass,
  extended,
  height,
  unsupported,
  showLoading,
}: ExampleEmbedProps) {
  const optionCode = React.useMemo(
    () => resolveOptionCode(engine, example, variant),
    [engine, example, variant],
  )
  const stackblitz = React.useMemo(
    () => (optionCode ? { title, optionSource: optionCode, height } : undefined),
    [title, optionCode, height],
  )

  if (unsupported) {
    return (
      <CompareShell
        title={title}
        carbonExample={carbonExample}
        chartClass={chartClass}
        unsupported={unsupported}
        engineLabel=""
        codeTabs={{}}
      />
    )
  }

  if (engine === 'semiotic') {
    const mod = getVariantModule(engine, example, variant)
    const chart = semioticCharts[example as keyof typeof semioticCharts]
    if (!mod || !chart) return null
    const { data, options } = mod as { data: unknown[]; options?: object }
    return (
      <CompareSemiotic
        title={title}
        chart={chart}
        chartProps={{ data, ...options } as React.ComponentProps<typeof chart>}
        optionCode={optionCode}
        chartData={data}
        carbonExample={carbonExample}
        chartClass={chartClass}
        extended={extended}
        height={height}
      />
    )
  }

  const echartsOption = (getVariantModule(engine, example, variant)?.option ?? {}) as EChartsOption
  return (
    <CompareECharts
      title={title}
      echartsOption={echartsOption}
      stackblitz={stackblitz}
      carbonExample={carbonExample}
      chartClass={chartClass}
      extended={extended}
      height={height}
      showLoading={showLoading}
    />
  )
}
