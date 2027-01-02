import { describe, it, expect } from 'vitest'
import {
  createBarProps,
  createLineProps,
  createMinimapLineProps,
  createMultiAxisLineProps,
  createStepLineProps,
  createTimeSeriesLineProps,
  createHeatmapProps,
  createPieProps,
  createDonutProps,
  donutCenterText,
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

const pieData = [
  { group: 'Small', value: 10 },
  { group: 'Large', value: 70 },
  { group: 'Large', value: 5 },
  { group: 'Missing', value: null },
  { group: 'Medium', value: 20 },
]

describe('createPieProps', () => {
  it('sums each group, drops rows without a number and sorts largest first', () => {
    const props = createPieProps(pieData)
    expect(props.data).toEqual([
      { group: 'Large', value: 75 },
      { group: 'Medium', value: 20 },
      { group: 'Small', value: 10 },
    ])
    expect(props.categoryAccessor).toBe('group')
    expect(props.valueAccessor).toBe('value')
  })

  it('reads slice values from the valueMapsTo field', () => {
    const props = createPieProps(
      [
        { group: 'A', value: 0, count: 3 },
        { group: 'B', value: 0, count: 9 },
      ],
      { valueMapsTo: 'count' },
    )
    expect(props.data).toEqual([
      { group: 'B', value: 9 },
      { group: 'A', value: 3 },
    ])
  })

  it('maps slices to the Carbon categorical palette in slice order', () => {
    const props = createPieProps(pieData)
    expect(Object.keys(props.colorScheme)).toEqual(['Large', 'Medium', 'Small'])
    expect(Object.values(props.colorScheme)).toEqual(pickColors(3, 'light'))
    const dark = createPieProps(pieData, { themeKey: 'g100' })
    expect(Object.values(dark.colorScheme)).toEqual(pickColors(3, 'dark'))
  })

  it('applies per-group colour overrides', () => {
    const props = createPieProps(pieData, { colors: { Large: '#ff0000' } })
    expect(props.colorScheme.Large).toBe('#ff0000')
    expect(props.colorScheme.Medium).toBe(pickColors(3, 'light')[1])
  })

  it('defaults to a responsive bottom legend and forwards loading, sizes and a11y text', () => {
    const props = createPieProps(pieData)
    expect(props.showLegend).toBe(true)
    expect(props.legendPosition).toBe('bottom')
    expect(props.responsiveWidth).toBe(true)
    expect(props).not.toHaveProperty('loading')

    const custom = createPieProps([], {
      loading: true,
      width: 300,
      height: 400,
      startAngle: 90,
      description: 'Browser share',
      summary: 'Summary',
      valueFormatter: (v) => `${v}%`,
    })
    expect(custom.loading).toBe(true)
    expect(custom.width).toBe(300)
    expect(custom.height).toBe(400)
    expect(custom).not.toHaveProperty('responsiveWidth')
    expect(custom.startAngle).toBe(90)
    expect(custom.description).toBe('Browser share')
    expect(custom.summary).toBe('Summary')
    expect(custom.valueFormat?.(5)).toBe('5%')
  })
})

describe('createDonutProps', () => {
  it('returns the pie props for the same rows', () => {
    expect(createDonutProps(pieData)).toEqual(createPieProps(pieData))
  })

  it('leaves innerRadius to Semiotic without a height or an explicit radius', () => {
    expect(createDonutProps(pieData)).not.toHaveProperty('innerRadius')
    expect(createDonutProps(pieData, { innerRadius: 90 }).innerRadius).toBe(90)
  })

  it("derives Carbon's 3/4 hole from the height", () => {
    expect(createDonutProps(pieData, { height: 400, legendPosition: 'left' }).innerRadius).toBe(139)
    expect(createDonutProps(pieData, { height: 400, showLegend: false }).innerRadius).toBe(139)
    // A bottom legend (the default) takes vertical space, so the ring is smaller.
    expect(createDonutProps(pieData, { height: 400 }).innerRadius).toBe(113)
    expect(createDonutProps(pieData, { height: 400, innerRadius: 90 }).innerRadius).toBe(90)
  })
})

describe('donutCenterText', () => {
  it('formats the total of all slices and adds the centre label', () => {
    expect(donutCenterText(pieData, { centerLabel: 'Browsers' })).toEqual({
      total: '105',
      label: 'Browsers',
    })
  })

  it('omits the label when none is given and reads valueMapsTo', () => {
    const rows = [
      { group: 'A', value: 0, count: 1200 },
      { group: 'B', value: 0, count: 34000 },
    ]
    expect(donutCenterText(rows, { valueMapsTo: 'count' })).toEqual({ total: '35,200' })
  })
})
