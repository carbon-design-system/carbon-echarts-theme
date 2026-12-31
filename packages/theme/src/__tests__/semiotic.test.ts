import { describe, it, expect } from 'vitest'
import {
  createAlluvialProps,
  createBarProps,
  createLineProps,
  createMinimapLineProps,
  createMultiAxisLineProps,
  createStepLineProps,
  createTimeSeriesLineProps,
  createHeatmapProps,
  createSemioticTheme,
  colorSchemeFor,
} from '../semiotic'
import { pickColors } from '../index'
import { tokens } from '../tokens'

const data = [
  { group: 'Qty', value: 65000 },
  { group: 'More', value: 29123 },
  { group: 'Sold', value: null },
  { group: 'Float', value: [1, 2] },
]

const lineData = [
  { group: 'Dataset 1', key: 'Qty', value: 34200 },
  { group: 'Dataset 1', key: 'More', value: 23500 },
  { group: 'Dataset 2', key: 'Qty', value: 12000 },
  { group: 'Dataset 2', key: 'More', value: 45000 },
]

const timeSeriesData = [
  { group: 'Dataset 1', date: '2023-01-01', value: 100 },
  { group: 'Dataset 1', date: '2023-01-02', value: 150 },
]

describe('colorSchemeFor', () => {
  it('maps g90/g100 to dark and white/g10 to light', () => {
    expect(colorSchemeFor('g90')).toBe('dark')
    expect(colorSchemeFor('g100')).toBe('dark')
    expect(colorSchemeFor('white')).toBe('light')
    expect(colorSchemeFor('g10')).toBe('light')
  })
})

describe('createSemioticTheme', () => {
  it('takes colours from Carbon tokens', () => {
    const t = createSemioticTheme('g100')
    expect(t.mode).toBe('dark')
    expect(t.colors.background).toBe(tokens.g100.background)
    expect(t.colors.text).toBe(tokens.g100.textPrimary)
  })

  it('defaults to the white theme', () => {
    expect(createSemioticTheme().mode).toBe('light')
  })
})

describe('createBarProps', () => {
  it('keeps only scalar numeric rows', () => {
    const props = createBarProps(data)
    expect(props.data).toEqual([
      { group: 'Qty', value: 65000 },
      { group: 'More', value: 29123 },
    ])
  })

  it('uses the same N-optimised colours as the ECharts preset', () => {
    const props = createBarProps(data)
    const [c1, c2] = pickColors(2, 'light')
    expect(props.colorScheme).toEqual({ Qty: c1, More: c2 })
  })

  it('uses the dark palette for dark themes', () => {
    const props = createBarProps(data, { themeKey: 'g90' })
    const [c1, c2] = pickColors(2, 'dark')
    expect(props.colorScheme).toEqual({ Qty: c1, More: c2 })
  })

  it('applies per-group colour overrides', () => {
    const props = createBarProps(data, { colors: { Qty: '#123456' } })
    expect(props.colorScheme.Qty).toBe('#123456')
  })

  it('maps options to Semiotic props', () => {
    const props = createBarProps(data, {
      title: 'T',
      xLabel: 'X',
      yLabel: 'Y',
      horizontal: true,
      width: 400,
      height: 300,
    })
    expect(props).toMatchObject({
      title: 'T',
      categoryLabel: 'X',
      valueLabel: 'Y',
      orientation: 'horizontal',
      width: 400,
      height: 300,
      legendInteraction: 'none',
    })
    expect(props.valueFormat(65000)).toBe((65000).toLocaleString())
  })

  it('follows the container width unless a width is given', () => {
    const responsive = createBarProps(data)
    expect(responsive.responsiveWidth).toBe(true)
    expect('width' in responsive).toBe(false)
    expect('height' in responsive).toBe(false)

    const fixed = createBarProps(data, { width: 400 })
    expect(fixed.width).toBe(400)
    expect('responsiveWidth' in fixed).toBe(false)
  })
})

describe('createLineProps', () => {
  it('shapes tabular data into indexed Semiotic line data rows for discrete categories', () => {
    const props = createLineProps(lineData)
    expect(props.data).toEqual([
      { group: 'Dataset 1', x: 0, category: 'Qty', value: 34200 },
      { group: 'Dataset 1', x: 1, category: 'More', value: 23500 },
      { group: 'Dataset 2', x: 0, category: 'Qty', value: 12000 },
      { group: 'Dataset 2', x: 1, category: 'More', value: 45000 },
    ])
    expect(props.xFormat?.(0)).toBe('Qty')
    expect(props.xFormat?.(1)).toBe('More')
    expect(props.xExtent).toEqual([0, 1])
  })

  it('sets lineBy, colorBy, and colorScheme from Carbon palette', () => {
    const props = createLineProps(lineData)
    const [c1, c2] = pickColors(2, 'light')
    expect(props.lineBy).toBe('group')
    expect(props.colorBy).toBe('group')
    expect(props.colorScheme).toEqual({ 'Dataset 1': c1, 'Dataset 2': c2 })
  })

  it('sets dark palette when dark theme is requested', () => {
    const props = createLineProps(lineData, { themeKey: 'g100' })
    const [c1, c2] = pickColors(2, 'dark')
    expect(props.colorScheme).toEqual({ 'Dataset 1': c1, 'Dataset 2': c2 })
  })

  it('detects time-series scale automatically', () => {
    const props = createLineProps(timeSeriesData)
    expect(props.xScaleType).toBe('time')
  })

  it('supports step line helper', () => {
    const props = createStepLineProps(lineData)
    expect(props.curve).toBe('stepAfter')
  })

  it('supports time-series helper', () => {
    const props = createTimeSeriesLineProps(timeSeriesData)
    expect(props.xScaleType).toBe('time')
  })

  it('supports threshold reference lines, yDomain, logScale, and valueFormatter', () => {
    const props = createLineProps(lineData, {
      thresholds: [{ value: 30000, label: 'Target' }],
      yDomain: [0, 60000],
      logScale: true,
      valueFormatter: (v) => `$${v}`,
      description: 'Line chart description',
      summary: 'Line chart summary',
    })
    expect(props.annotations).toEqual([{ type: 'y-threshold', value: 30000, label: 'Target' }])
    expect(props.yExtent).toEqual([0, 60000])
    expect(props.yScaleType).toBe('log')
    expect(props.valueFormat?.(100)).toBe('$100')
    expect(props.description).toBe('Line chart description')
    expect(props.summary).toBe('Line chart summary')
  })

  it('supports legendInteraction and retains all groups in data', () => {
    const props = createLineProps(lineData, {
      legendInteraction: 'isolate',
    })
    expect(props.data).toHaveLength(4)
    expect(props.legendInteraction).toBe('isolate')
    expect(Object.keys(props.colorScheme)).toEqual(['Dataset 1', 'Dataset 2'])
  })

  it('supports axisLabelRotate by enabling autoRotate on bottom axis', () => {
    const props = createLineProps(timeSeriesData, {
      axisLabelRotate: -45,
    })
    expect(props.frameProps?.axes).toBeDefined()
    expect(props.frameProps?.axes?.[0]).toMatchObject({
      orient: 'bottom',
      autoRotate: true,
    })
  })

  it('passes loading through only when set', () => {
    expect(createLineProps(lineData, { loading: true }).loading).toBe(true)
    expect(createLineProps(lineData).loading).toBeUndefined()
  })
})

describe('createMinimapLineProps', () => {
  it('drops legendInteraction and adds a minimap overview', () => {
    const props = createMinimapLineProps(timeSeriesData, { timeSeries: true })
    expect(props.minimap).toEqual({ height: 60 })
    expect('legendInteraction' in props).toBe(false)
    expect(props.data).toHaveLength(2)
  })
})

describe('createMultiAxisLineProps', () => {
  const dual = [
    { group: 'Temperature', date: '2019-01-01', value: 10 },
    { group: 'Temperature', date: '2019-01-02', value: 12 },
    { group: 'Rainfall', date: '2019-01-01', value: 80 },
    { group: 'Rainfall', date: '2019-01-02', value: 60 },
  ]

  it('pivots rows to one field per group and one series per axis', () => {
    const props = createMultiAxisLineProps(dual, {
      secondaryGroups: ['Rainfall'],
      yLabel: 'Temp (°C)',
      secondaryLabel: 'Rainfall (mm)',
    })
    expect(props.data).toHaveLength(2)
    expect(props.data[0]).toMatchObject({ Temperature: 10, Rainfall: 80 })
    expect(props.data[0].x).toBeInstanceOf(Date)
    expect(props.series.map((s) => s.yAccessor)).toEqual(['Temperature', 'Rainfall'])
    expect(props.series.map((s) => s.label)).toEqual(['Temp (°C)', 'Rainfall (mm)'])
  })

  it('puts the secondary group on the second axis regardless of row order', () => {
    const props = createMultiAxisLineProps([...dual].reverse(), {
      secondaryGroups: ['Temperature'],
    })
    expect(props.series.map((s) => s.yAccessor)).toEqual(['Rainfall', 'Temperature'])
  })
})

describe('createBarProps — extended options', () => {
  it('supports thresholds, yDomain, custom valueFormatter, and a11y fields', () => {
    const props = createBarProps(data, {
      thresholds: [{ value: 50000, label: 'Quota' }],
      yDomain: [0, 80000],
      valueFormatter: (v) => `${v} units`,
      description: 'Bar chart description',
      summary: 'Bar chart summary',
    })
    expect(props.annotations).toEqual([{ type: 'y-threshold', value: 50000, label: 'Quota' }])
    expect(props.valueExtent).toEqual([0, 80000])
    expect(props.valueFormat(100)).toBe('100 units')
    expect(props.description).toBe('Bar chart description')
    expect(props.summary).toBe('Bar chart summary')
  })

  it('supports bar legend interaction', () => {
    const props = createBarProps(data, {
      legendInteraction: 'highlight',
    })
    expect(props.data).toHaveLength(2)
    expect(props.legendInteraction).toBe('highlight')
    expect(Object.keys(props.colorScheme)).toEqual(['Qty', 'More'])
  })
})

describe('neutral root exports', () => {
  it('exposes pickColors from the root entry', () => {
    expect(pickColors(1)).toHaveLength(1)
  })
})

describe('createSemioticTheme — full slot coverage', () => {
  it('fills the status colours from Carbon support tokens', () => {
    const t = createSemioticTheme('g100')
    expect(t.colors.success).toBe(tokens.g100.supportSuccess)
    expect(t.colors.danger).toBe(tokens.g100.supportError)
    expect(t.colors.warning).toBe(tokens.g100.supportWarning)
    expect(t.colors.info).toBe(tokens.g100.supportInfo)
  })

  it('uses the first two categorical colours as primary-adjacent palette', () => {
    const t = createSemioticTheme('white')
    expect(t.colors.secondary).toBe(t.colors.categorical[1])
  })

  it('matches the ECharts theme for tooltip shadow and legend/title sizes', () => {
    const t = createSemioticTheme()
    expect(t.tooltip.shadow).toBe('0 2px 6px rgba(0,0,0,.20)')
    expect(t.typography.legendSize).toBe(12)
    expect(t.typography.titleFontSize).toBe(14)
  })
})

const heatmapData = [
  { group: 'January', key: 'A', value: 41 },
  { group: 'January', key: 'B', value: 7 },
  { group: 'February', key: 'A', value: 16 },
  { group: 'February', key: 'B', value: 5 },
]

describe('createHeatmapProps', () => {
  it('shapes tabular matrix data into 2D indexed coordinates', () => {
    const props = createHeatmapProps(heatmapData, {
      title: 'Heatmap Matrix',
      xLabel: 'Letters',
      yLabel: 'Months',
    })
    expect(props.data).toEqual([
      { group: 'January', key: 'A', x: 0, y: 0, value: 41 },
      { group: 'January', key: 'B', x: 1, y: 0, value: 7 },
      { group: 'February', key: 'A', x: 0, y: 1, value: 16 },
      { group: 'February', key: 'B', x: 1, y: 1, value: 5 },
    ])
    expect(props.xFormat?.(0)).toBe('A')
    expect(props.xFormat?.(1)).toBe('B')
    expect(props.yFormat?.(0)).toBe('January')
    expect(props.yFormat?.(1)).toBe('February')
    expect(props.frameProps?.axes).toEqual([
      { orient: 'bottom', ticks: 2, tickValues: [0, 1] },
      { orient: 'left', ticks: 2, tickValues: [0, 1] },
    ])
  })

  it('supports custom colorScheme, valueFormatter, and a11y properties', () => {
    const props = createHeatmapProps(heatmapData, {
      colorScheme: 'purples',
      valueFormatter: (v) => `${v}%`,
      description: 'Monthly performance heatmap',
      summary: 'Summary of 2023 matrix',
    })
    expect(props.colorScheme).toBe('purples')
    expect(props.valueFormat?.(41)).toBe('41%')
    expect(props.description).toBe('Monthly performance heatmap')
    expect(props.summary).toBe('Summary of 2023 matrix')
  })

  it('defaults the cell border to the Carbon background token of themeKey', () => {
    expect(createHeatmapProps(heatmapData).cellBorderColor).toBe(tokens.white.background)
    expect(createHeatmapProps(heatmapData, { themeKey: 'g100' }).cellBorderColor).toBe(
      tokens.g100.background,
    )
  })

  it('lets an explicit cellBorderColor win over themeKey', () => {
    const props = createHeatmapProps(heatmapData, { themeKey: 'g100', cellBorderColor: '#ff0000' })
    expect(props.cellBorderColor).toBe('#ff0000')
  })
})

describe('createAlluvialProps', () => {
  const links = [
    { source: 'A', target: 'B', value: 10 },
    { source: 'A', target: 'C', value: 5 },
    { source: 'B', target: 'D', value: 8 },
  ]

  it('passes the links through and derives one node per unique name', () => {
    const props = createAlluvialProps(links)
    expect(props.edges).toEqual(links)
    expect(props.nodes.map((n) => n.id)).toEqual(['A', 'B', 'C', 'D'])
  })

  it('labels nodes with the flow through them (max of inflow and outflow)', () => {
    const labels = Object.fromEntries(createAlluvialProps(links).nodes.map((n) => [n.id, n.label]))
    expect(labels).toEqual({ A: 'A (15)', B: 'B (10)', C: 'C (5)', D: 'D (8)' })
  })

  it('colours every source node from the N-colour palette, in order of appearance', () => {
    const { colorScheme } = createAlluvialProps(links)
    // Sources are A and B (N = 2); targets C and D get no entry.
    expect(Object.keys(colorScheme)).toEqual(['A', 'B'])
    expect(Object.values(colorScheme)).toEqual(pickColors(2, colorSchemeFor('white')))
  })

  it('monochrome: all sources share the first palette colour', () => {
    const { colorScheme } = createAlluvialProps(links, { monochrome: true })
    const first = pickColors(2, colorSchemeFor('white'))[0]
    expect(colorScheme).toEqual({ A: first, B: first })
  })

  it('colors overrides matching sources and ignores unknown names', () => {
    const { colorScheme } = createAlluvialProps(links, { colors: { A: '#ff0000', Z: '#00ff00' } })
    expect(colorScheme.A).toBe('#ff0000')
    expect(colorScheme.B).toBe(pickColors(2, colorSchemeFor('white'))[1])
    expect(colorScheme).not.toHaveProperty('Z')
  })

  it('draws node bars in the theme text colour and links in the source colour', () => {
    const props = createAlluvialProps(links, { themeKey: 'g100' })
    expect(props.edgeColorBy).toBe('source')
    expect(props.edgeOpacity).toBe(0.8)
    expect(props.frameProps.nodeStyle({}).fill).toBe(tokens.g100.textPrimary)
  })

  it('uses the dark palette for dark themes', () => {
    const { colorScheme } = createAlluvialProps(links, { themeKey: 'g90' })
    expect(Object.values(colorScheme)).toEqual(pickColors(2, colorSchemeFor('g90')))
  })

  it('converts nodePadding (px) to a fraction of the height', () => {
    expect(createAlluvialProps(links, { nodePadding: 40 }).nodePaddingRatio).toBe(0.1)
    expect(createAlluvialProps(links, { nodePadding: 40, height: 200 }).nodePaddingRatio).toBe(0.2)
    expect(createAlluvialProps(links)).not.toHaveProperty('nodePaddingRatio')
  })

  it('applies alignment, orientation and width defaults', () => {
    const props = createAlluvialProps(links)
    expect(props.nodeAlign).toBe('justify')
    expect(props.orientation).toBe('horizontal')
    expect(props.nodeWidth).toBe(6)
    expect(props.responsiveWidth).toBe(true)
    expect(createAlluvialProps(links, { nodeAlign: 'left', width: 500 })).toMatchObject({
      nodeAlign: 'left',
      width: 500,
    })
  })
})
