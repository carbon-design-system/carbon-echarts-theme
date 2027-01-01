import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaBoundedData as data } from '../../datasets/area'

// `highlights` draw Carbon's `axes.bottom.highlights` as vertical `x-band` annotations.
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'catmullRom',
  xLabel: '2023 Annual Sales Figures',
  showLegend: false,
  bounds: true,
  highlights: [
    { start: '2023-01-03', end: '2023-01-08', label: 'Custom formatter' },
    { start: '2023-01-13', end: '2023-01-14', label: 'Custom formatter' },
  ],
}
