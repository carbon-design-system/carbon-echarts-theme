import { pickColors } from '../presets/_transform'
import { tokens, type ThemeKey } from '../tokens'
import { colorSchemeFor } from './theme'

/** One directed flow: `value` units from `source` to `target`. */
export interface AlluvialRow {
  source: string
  target: string
  value: number
}

export interface AlluvialPresetOptions {
  title?: string
  /** Screen reader description for accessibility (aria-label). */
  description?: string
  /** Screen reader summary note for accessibility. */
  summary?: string
  /** Flow direction. Default `'horizontal'` (left to right). */
  orientation?: 'horizontal' | 'vertical'
  /** Node alignment. Default `'justify'`. Carbon Charts `nodeAlignment`. */
  nodeAlign?: 'justify' | 'left' | 'right'
  /** Node bar width in pixels. Default `6`. */
  nodeWidth?: number
  /**
   * Gap between nodes in pixels. Carbon Charts `nodePadding`. Semiotic sizes the gap as a
   * fraction of the chart height, so this is converted using `height` (default `400`).
   */
  nodePadding?: number
  /**
   * Per-node colour overrides `{ [node name]: colour }`. Links take the colour of their source
   * node, so only source nodes are affected; other names are ignored.
   */
  colors?: Record<string, string>
  /**
   * One colour for all nodes and links: the first slot of the N-colour palette
   * (N = number of source nodes), as in Carbon Charts.
   */
  monochrome?: boolean
  /** Carbon theme key. Selects the light or dark palette. Default `'white'`. */
  themeKey?: ThemeKey
  width?: number
  height?: number
}

/** A node as passed to Semiotic: `id` is the node name, `label` the text drawn next to it. */
export interface AlluvialNodeDatum {
  id: string
  label: string
}

/** Structural subset of Semiotic's `NetworkMarkStyle` for a node. */
interface AlluvialNodeStyle {
  fill: string
  stroke: string
}

/**
 * Structural subset of Semiotic's `SankeyDiagramProps`. Declared locally so this package does
 * not depend on `semiotic`. Spread it into `<SankeyDiagram>`.
 */
export interface SemioticAlluvialProps {
  edges: AlluvialRow[]
  nodes: AlluvialNodeDatum[]
  sourceAccessor: 'source'
  targetAccessor: 'target'
  valueAccessor: 'value'
  nodeIdAccessor: 'id'
  nodeLabel: 'label'
  colorBy: 'id'
  colorScheme: Record<string, string>
  edgeColorBy: 'source'
  edgeOpacity: number
  orientation: 'horizontal' | 'vertical'
  nodeAlign: 'justify' | 'left' | 'right'
  nodeWidth: number
  nodePaddingRatio?: number
  showLabels: boolean
  showLegend: boolean
  enableHover: boolean
  title?: string
  description?: string
  summary?: string
  /** Follow the parent container's width. Set unless an explicit `width` was given. */
  responsiveWidth?: boolean
  width?: number
  height?: number
  frameProps: {
    nodeStyle: (d: Record<string, unknown>) => AlluvialNodeStyle
  }
}

/** Height used to turn `nodePadding` (px) into Semiotic's fractional padding. */
const DEFAULT_HEIGHT = 400

/**
 * Semiotic counterpart of `createAlluvialOptions`: an alluvial (Sankey) diagram.
 * Takes the same `{ source, target, value }` link rows and returns props for Semiotic's
 * `SankeyDiagram`.
 *
 * Colours follow Carbon Charts: every node that is the source of a link gets one colour from the
 * N-colour categorical palette (N = number of such nodes, in order of first appearance), each
 * link takes the colour of its source node, and the node bars are drawn in the text colour.
 * Semiotic cannot blend a link from its source to its target colour, so Carbon's gradient links
 * are drawn in the source colour.
 *
 * @example
 * <SankeyDiagram {...createAlluvialProps(links, { monochrome: true })} />
 */
export function createAlluvialProps(
  data: AlluvialRow[],
  opts: AlluvialPresetOptions = {},
): SemioticAlluvialProps {
  const themeKey = opts.themeKey ?? 'white'
  const rows = data.filter((d) => typeof d.value === 'number')

  const names = [...new Set(rows.flatMap((d) => [d.source, d.target]))]
  const sources = [...new Set(rows.map((d) => d.source))]
  // Label total = flow through the node (larger of inflow and outflow), as in Carbon.
  const inflow = new Map<string, number>()
  const outflow = new Map<string, number>()
  for (const d of rows) {
    outflow.set(d.source, (outflow.get(d.source) ?? 0) + d.value)
    inflow.set(d.target, (inflow.get(d.target) ?? 0) + d.value)
  }
  const totalOf = (id: string) => Math.max(inflow.get(id) ?? 0, outflow.get(id) ?? 0)

  const palette = pickColors(sources.length, colorSchemeFor(themeKey))
  const colorScheme: Record<string, string> = {}
  sources.forEach((name, i) => {
    colorScheme[name] = opts.colors?.[name] ?? palette[opts.monochrome ? 0 : i]!
  })

  const nodeFill = tokens[themeKey].textPrimary
  const height = opts.height ?? DEFAULT_HEIGHT

  return {
    edges: rows.map((d) => ({ source: d.source, target: d.target, value: d.value })),
    nodes: names.map((id) => ({ id, label: `${id} (${totalOf(id)})` })),
    sourceAccessor: 'source',
    targetAccessor: 'target',
    valueAccessor: 'value',
    nodeIdAccessor: 'id',
    nodeLabel: 'label',
    colorBy: 'id',
    colorScheme,
    edgeColorBy: 'source',
    // Carbon Charts' resting link opacity.
    edgeOpacity: 0.8,
    orientation: opts.orientation ?? 'horizontal',
    nodeAlign: opts.nodeAlign ?? 'justify',
    nodeWidth: opts.nodeWidth ?? 6,
    ...(opts.nodePadding !== undefined ? { nodePaddingRatio: opts.nodePadding / height } : {}),
    showLabels: true,
    showLegend: false,
    enableHover: true,
    title: opts.title,
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.summary ? { summary: opts.summary } : {}),
    ...(opts.width !== undefined ? { width: opts.width } : { responsiveWidth: true }),
    ...(opts.height !== undefined && { height: opts.height }),
    frameProps: {
      nodeStyle: () => ({ fill: nodeFill, stroke: nodeFill }),
    },
  }
}
