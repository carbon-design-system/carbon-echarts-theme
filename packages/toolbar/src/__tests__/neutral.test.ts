import { describe, it, expect, vi, afterEach } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import {
  DEFAULT_EXPORT_BACKGROUND,
  createSvgChartSource,
  fromECharts,
  type EChartsLike,
} from '../index'

const SRC = join(__dirname, '..')

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : sourceFiles(path)
    return path.endsWith('.ts') ? [path] : []
  })
}

describe('engine-neutral toolbar', () => {
  it('imports `echarts` nowhere in src (value or type), so the peer can be optional', () => {
    const offenders = sourceFiles(SRC).filter((file) =>
      /(?:from\s+|import\s*\(\s*|require\s*\(\s*)['"]echarts(?:\/[^'"]*)?['"]/.test(
        readFileSync(file, 'utf8'),
      ),
    )
    expect(offenders.map((f) => relative(SRC, f))).toEqual([])
  })
})

describe('image export background', () => {
  afterEach(() => vi.unstubAllGlobals())

  const echartsWith = (backgroundColor?: unknown) => {
    const getDataURL = vi.fn(() => 'data:image/png;base64,AAA')
    const instance: EChartsLike = {
      getOption: () => ({ backgroundColor, series: [] }),
      getDataURL,
    }
    return { instance, getDataURL }
  }

  it('uses the ECharts option backgroundColor (Carbon theme sets it) for native export', () => {
    const { instance, getDataURL } = echartsWith('#161616')
    fromECharts(instance).getDataURL?.('png')
    expect(getDataURL).toHaveBeenCalledWith(expect.objectContaining({ backgroundColor: '#161616' }))
  })

  it.each([undefined, '', 'transparent', { type: 'linear' }])(
    'falls back to white when the option background is %j',
    (bg) => {
      const { instance, getDataURL } = echartsWith(bg)
      fromECharts(instance).getDataURL?.('png')
      expect(getDataURL).toHaveBeenCalledWith(
        expect.objectContaining({ backgroundColor: DEFAULT_EXPORT_BACKGROUND }),
      )
      expect(fromECharts(instance).getBackgroundColor?.()).toBeUndefined()
    },
  )

  it('lets an SVG chart source supply the theme background', () => {
    const source = createSvgChartSource({
      getTableData: () => null,
      getRoot: () => null,
      backgroundColor: '#161616',
    })
    expect(source.getBackgroundColor?.()).toBe('#161616')
    expect(
      createSvgChartSource({
        getTableData: () => null,
        getRoot: () => null,
      }).getBackgroundColor?.(),
    ).toBeUndefined()
  })
})
