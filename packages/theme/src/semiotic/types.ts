export type SemioticCurve =
  | 'linear'
  | 'monotoneX'
  | 'monotoneY'
  | 'step'
  | 'stepAfter'
  | 'stepBefore'
  | 'basis'
  | 'cardinal'
  | 'catmullRom'

export type SemioticLegendInteraction = 'none' | 'highlight' | 'isolate'

export type SemioticLegendPosition = 'bottom' | 'top' | 'left' | 'right'

export interface SemioticThresholdDef {
  /** Value at which to draw the threshold line */
  value: number
  /** Optional label text */
  label?: string
}
