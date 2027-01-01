import type { EChartsOption } from 'echarts'

// ECharts has no built-in skeleton. The option is empty; the shimmer overlay comes from
// showSkeleton() in '@carbon/echarts-theme/skeleton' (Carbon Charts: `data: { loading: true }`).
export const option: EChartsOption = {}
