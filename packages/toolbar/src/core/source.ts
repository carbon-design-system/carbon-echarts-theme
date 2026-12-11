import { buildTableData, buildTableFromData, type TableFromDataOptions } from './extract'
import type { TableData } from './extract/types'

/** Background used for image export when a source does not provide one. */
export const DEFAULT_EXPORT_BACKGROUND = '#ffffff'

/**
 * The part of an ECharts instance the toolbar uses. Declared structurally so
 * this package never imports `echarts`, even as a type: an `EChartsType` is
 * assignable to it, and Semiotic-only adopters do not need `echarts` installed.
 */
export interface EChartsLike {
  getOption(): unknown
  getDataURL(opts?: {
    type?: 'png' | 'jpeg' | 'svg'
    pixelRatio?: number
    backgroundColor?: string
  }): string
  getDom?(): HTMLElement | null
}

/**
 * Renderer-neutral description of a chart, as the toolbar needs it.
 *
 * The toolbar never talks to a charting library directly. It asks a
 * `ChartSource` for the chart's tabular data (table modal, CSV) and for an
 * image (PNG/JPG). ECharts instances are adapted automatically; any other
 * library (Semiotic, Plot, …) implements this interface.
 */
export interface ChartSource {
  /** Tabular data for the table modal and CSV export. `null` when there is nothing to show. */
  getTableData(): TableData | null
  /**
   * Optional. Return a PNG/JPEG data URL when the renderer can produce one natively
   * (e.g. canvas). Return `undefined` to fall back to rasterising `getSvgElement()`.
   */
  getDataURL?(type: 'png' | 'jpeg'): string | undefined
  /** Optional. Single `<svg>` element to rasterise when `getDataURL` is absent or unavailable. */
  getSvgElement?(): SVGSVGElement | null
  /**
   * Optional. Colour painted behind the exported image, so dark themes do not
   * export on white. Defaults to `DEFAULT_EXPORT_BACKGROUND` when absent.
   */
  getBackgroundColor?(): string | undefined
}

/** What the toolbar accepts: an ECharts instance, a declarative SVG chart options object, or a custom `ChartSource`. */
export type ChartSourceInput = EChartsLike | ChartSource | SvgChartSourceOptions

function isEChartsLike(input: ChartSourceInput): input is EChartsLike {
  return typeof (input as EChartsLike).getOption === 'function'
}

/** Keys that only `SvgChartSourceOptions` has; a `ChartSource` never does. */
const SVG_OPTION_KEYS = ['getRoot', 'backgroundColor', 'type', 'data', 'tableOptions'] as const

/**
 * `SvgChartSourceOptions` also has an optional `getTableData`, so that method
 * alone cannot tell the two apart. An object is a `ChartSource` only when it
 * has `getTableData` and none of the SVG-options-only keys.
 */
function isChartSource(input: ChartSourceInput): input is ChartSource {
  return (
    typeof (input as ChartSource).getTableData === 'function' &&
    !SVG_OPTION_KEYS.some((key) => key in input)
  )
}

/** The opaque `backgroundColor` of an ECharts option (the Carbon theme sets one), if any. */
function echartsBackground(instance: EChartsLike): string | undefined {
  const bg = (instance.getOption() as { backgroundColor?: unknown } | undefined)?.backgroundColor
  return typeof bg === 'string' && bg && bg !== 'transparent' ? bg : undefined
}

/** Adapts an ECharts instance to a `ChartSource`. */
export function fromECharts(instance: EChartsLike): ChartSource {
  return {
    getTableData: () => buildTableData(instance),
    getDataURL: (type) =>
      instance.getDataURL({
        type,
        pixelRatio: 2,
        backgroundColor: echartsBackground(instance) ?? DEFAULT_EXPORT_BACKGROUND,
      }) || undefined,
    getSvgElement: () => instance.getDom?.()?.querySelector('svg') ?? null,
    getBackgroundColor: () => echartsBackground(instance),
  }
}

/**
 * Normalises a toolbar input to a `ChartSource`.
 *
 * An ECharts instance is checked first, then a `ChartSource`. Anything left is
 * treated as `SvgChartSourceOptions`, with `defaultRoot` (the toolbar container)
 * as the SVG root when none is given.
 *
 * Note: `{ getTableData }` alone is a `ChartSource` (no image export). To get
 * SVG image export from the container with a custom `getTableData`, also pass
 * `getRoot` or `backgroundColor`, or use `createSvgChartSource`.
 */
export function toChartSource(
  input: ChartSourceInput,
  defaultRoot?: ParentNode | null,
): ChartSource {
  if (isEChartsLike(input)) return fromECharts(input)
  if (isChartSource(input)) return input
  return createSvgChartSource({
    ...input,
    getRoot: input.getRoot ?? (() => defaultRoot ?? null),
  })
}

const CSS_VAR = /var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)/g

/**
 * A standalone SVG rasterised through `<img>` cannot see the page's CSS custom
 * properties or inherited fonts. Replace each `var(--x, fallback)` with its
 * computed value so the exported image keeps the chart's theme.
 */
function inlineCssVars(el: Element, computed: CSSStyleDeclaration): void {
  for (const attr of Array.from(el.attributes)) {
    if (!attr.value.includes('var(')) continue
    el.setAttribute(
      attr.name,
      attr.value.replace(CSS_VAR, (_, name: string, fallback?: string) => {
        return computed.getPropertyValue(name).trim() || fallback?.trim() || ''
      }),
    )
  }
}

const SVG_NS = 'http://www.w3.org/2000/svg'

/** Rendered size of a chart layer in CSS pixels, or `null` when it cannot be measured. */
function layerSize(el: Element): { width: number; height: number } | null {
  const rect = el.getBoundingClientRect?.()
  if (rect && rect.width > 0 && rect.height > 0) return { width: rect.width, height: rect.height }
  const width = parseFloat(el.getAttribute('width') ?? '')
  const height = parseFloat(el.getAttribute('height') ?? '')
  return width > 0 && height > 0 ? { width, height } : null
}

/** Wraps a canvas layer as an SVG `<image>` so it can be painted inside the merged SVG. */
function canvasToSvgImage(canvas: HTMLCanvasElement): SVGImageElement | null {
  const size = layerSize(canvas)
  if (!size) return null
  let dataUrl: string
  try {
    dataUrl = canvas.toDataURL('image/png')
  } catch {
    return null // tainted canvas: skip the layer rather than fail the export
  }
  const image = document.createElementNS(SVG_NS, 'image')
  image.setAttribute('href', dataUrl)
  image.setAttribute('x', '0')
  image.setAttribute('y', '0')
  image.setAttribute('width', String(size.width))
  image.setAttribute('height', String(size.height))
  return image
}

/**
 * Some libraries (e.g. Semiotic) draw a chart in several stacked layers: `<svg>`
 * for background, axes and labels, and a `<canvas>` for the marks. Returns one
 * `<svg>` with all layers merged in paint order, ready to rasterise. Canvas
 * layers are embedded as `<image>`. Returns `null` if `root` has no chart `<svg>`.
 *
 * The first `<svg>` is the base and must be the bottom layer; a canvas that
 * appears before it in the DOM is not supported.
 *
 * The toolbar's own icons live inside the same container, so layers inside the
 * toolbar are skipped. In a browser, the rendered size is set explicitly (the
 * layers are often sized only by CSS), and CSS variables and the inherited font
 * are inlined so the image matches the on-screen chart.
 */
export function mergeSvgLayers(root: ParentNode | null): SVGSVGElement | null {
  const layers = Array.from(root?.querySelectorAll('svg, canvas') ?? []).filter(
    (el) => !el.closest?.('.cds--cc--toolbar'),
  )
  const base = layers.find((el) => el.tagName?.toLowerCase() !== 'canvas')
  if (!base) return null

  const merged = base.cloneNode(true) as SVGSVGElement
  const baseIndex = layers.indexOf(base)
  for (const layer of layers.slice(baseIndex + 1)) {
    if (layer.tagName?.toLowerCase() === 'canvas') {
      const image = canvasToSvgImage(layer as HTMLCanvasElement)
      if (image) merged.appendChild(image)
    } else {
      Array.from(layer.children).forEach((child) => merged.appendChild(child.cloneNode(true)))
    }
  }

  const size = layerSize(base)
  if (size) {
    merged.setAttribute('width', String(size.width))
    merged.setAttribute('height', String(size.height))
    merged.setAttribute('viewBox', `0 0 ${size.width} ${size.height}`)
  }
  if (typeof getComputedStyle === 'function' && base.isConnected) {
    const computed = getComputedStyle(base)
    merged.style.fontFamily = computed.fontFamily
    inlineCssVars(merged, computed)
    merged.querySelectorAll('*').forEach((el) => inlineCssVars(el, computed))
  }
  return merged
}

export interface SvgChartSourceOptions {
  /** Tabular data callback for the table modal and CSV export. */
  getTableData?: () => TableData | null
  /** Chart type to format table data automatically (e.g. 'bar', 'line', 'pie', 'heatmap', etc.) */
  type?: string
  /** Raw tabular data or preset rows to format into a table */
  data?: unknown[]
  /** Optional custom axis/column header labels when deriving table from data */
  tableOptions?: TableFromDataOptions
  /** The element containing the rendered chart's `<svg>` layer(s). Defaults to container when passed to toolbar. */
  getRoot?: () => ParentNode | null
  /** Colour behind the exported image, e.g. the Carbon theme background. Default white. */
  backgroundColor?: string
}

/**
 * Builds a `ChartSource` for any SVG-rendered chart. Image export rasterises
 * the (merged) SVG layers.
 *
 * @example
 * const source = createSvgChartSource({
 *   type: 'bar',
 *   data,
 *   getRoot: () => wrapRef.current,
 * })
 * createChartToolbar(wrapRef.current, source, { title: 'My chart' })
 */
export function createSvgChartSource(options: SvgChartSourceOptions): ChartSource {
  return {
    getTableData:
      options.getTableData ??
      (() => {
        if (options.data) {
          return buildTableFromData(options.data, options.type, options.tableOptions)
        }
        return null
      }),
    getSvgElement: () => mergeSvgLayers(options.getRoot ? options.getRoot() : null),
    getBackgroundColor: () => options.backgroundColor,
  }
}
