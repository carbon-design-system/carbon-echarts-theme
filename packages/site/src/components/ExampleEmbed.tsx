import React from 'react'
import type { EChartsOption } from 'echarts'
import { CompareECharts } from './CompareECharts'
import { CompareSemiotic } from './CompareSemiotic'
import { CompareShell } from './CompareShell'
import type { CarbonChartExample } from './CarbonChart'
import { CarbonChoroplethMap } from '../semiotic/CarbonChoroplethMap'
import { CarbonLineChart } from '../semiotic/CarbonLineChart'

export type ExampleEngine = 'echarts' | 'semiotic'

// Source of every variant file under data/<engine>/<name>, loaded as raw text at build time.
const exampleSources = import.meta.glob(['../data/echarts/*/*.ts', '../data/semiotic/*/*.ts'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Source of the shared datasets that ECharts variants import (`import { x as data } from '../../datasets/<name>'`).
const datasetSources = import.meta.glob('../data/datasets/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const DATASET_IMPORT = /^import \{ (\w+) as data \} from '\.\.\/\.\.\/datasets\/(\w+)'\n/m

/**
 * StackBlitz and the code tabs get a variant file as a standalone `src/option.ts`, where the
 * relative dataset import would not resolve. Replace it with the dataset's declaration(s).
 */
function inlineDatasetImport(source: string): string {
  const match = DATASET_IMPORT.exec(source)
  if (!match) return source
  const [importLine, exportName, datasetName] = match
  const datasetSource = datasetSources[`../data/datasets/${datasetName}.ts`]
  if (!datasetSource) return source

  // Declarations are separated by blank lines; a doc comment above one is dropped.
  const declarations = new Map<string, string>()
  for (const block of datasetSource.split('\n\n')) {
    const found = /^export const (\w+)/m.exec(block)
    if (found) {
      declarations.set(found[1], block.slice(block.indexOf('export const ')).trimEnd())
    }
  }

  // Dependencies first (e.g. the dual-axis rows are derived from the Carbon-shaped rows).
  const ordered: string[] = []
  const visit = (name: string) => {
    if (ordered.includes(name)) return
    const body = declarations.get(name)
    if (!body) return
    for (const other of declarations.keys()) {
      if (other !== name && new RegExp(`\\b${other}\\b`).test(body)) visit(other)
    }
    ordered.push(name)
  }
  visit(exportName)

  const inlined = ordered
    .map((name) => {
      const body = (declarations.get(name) ?? '')
        .replace(/^export const /, 'const ')
        .replace(': ChartTabularData', '')
      return name === exportName ? body.replace(`const ${name}`, 'const data') : body
    })
    .join('\n\n')
  return source.replace(importLine, `\n${inlined}\n`)
}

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
  const source = key ? (exampleSources[key] ?? '') : ''
  return engine === 'echarts' ? inlineDatasetImport(source) : source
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
const semioticCharts = { choropleth: CarbonChoroplethMap, line: CarbonLineChart } as const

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
  /**
   * ECharts only: show the StackBlitz launchers. Default `true`. Turn off when the variant file
   * cannot run on its own (for example the choropleth needs a registered map); the variant source
   * is then shown in the code tabs instead.
   */
  stackblitz?: boolean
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
  stackblitz: showStackblitz = true,
}: ExampleEmbedProps) {
  const optionCode = React.useMemo(
    () => resolveOptionCode(engine, example, variant),
    [engine, example, variant],
  )
  const stackblitz = React.useMemo(
    () => (optionCode && showStackblitz ? { title, optionSource: optionCode, height } : undefined),
    [title, optionCode, height, showStackblitz],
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
      optionCode={showStackblitz ? undefined : optionCode}
      carbonExample={carbonExample}
      chartClass={chartClass}
      extended={extended}
      height={height}
      showLoading={showLoading}
    />
  )
}
