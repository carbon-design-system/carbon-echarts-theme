import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { propMeterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  proportional: true,
  total: 2000,
  unit: 'MB',
  totalFormatter: (total: number) => `custom total string for: ${total}`,
  breakdownFormatter: (x: { datasetsTotal: number }) =>
    `You are using ${x.datasetsTotal} GB of the space this label is really long will need to be truncated with a tooltip Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
}
