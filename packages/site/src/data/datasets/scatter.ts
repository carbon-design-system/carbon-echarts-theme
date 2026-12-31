import type { ChartTabularData } from '@carbon/echarts-theme'
import { lineTimeSeriesData } from './line'

export const doubleLinearScatterData: Record<string, any>[] = [
  { group: 'Dataset 1', employees: 5000, sales: 32100 },
  { group: 'Dataset 1', employees: 3000, sales: 25100 },
  { group: 'Dataset 1', employees: 8000, sales: 12100 },
  { group: 'Dataset 1', employees: 4000, sales: 53100 },
  { group: 'Dataset 2', employees: 5000, sales: 32100 },
  { group: 'Dataset 2', employees: 2000, sales: 34100 },
  { group: 'Dataset 2', employees: 4000, sales: 23100 },
  { group: 'Dataset 2', employees: 7000, sales: 14100 },
  { group: 'Dataset 2', employees: 6000, sales: 53100 },
]

export const scatterDiscreteData = [
  { group: 'Dataset 1', key: 'Qty', value: 34200 },
  { group: 'Dataset 1', key: 'More', value: 23500 },
  { group: 'Dataset 1', key: 'Sold', value: 53100 },
  { group: 'Dataset 1', key: 'Restocking', value: 42300 },
  { group: 'Dataset 1', key: 'Misc', value: 12300 },
  { group: 'Dataset 2', key: 'Qty', value: 34200 },
  { group: 'Dataset 2', key: 'More', value: 53200 },
  { group: 'Dataset 2', key: 'Sold', value: 42300 },
  { group: 'Dataset 2', key: 'Restocking', value: 21400 },
  { group: 'Dataset 2', key: 'Misc', value: 0 },
  { group: 'Dataset 3', key: 'Qty', value: 41200 },
  { group: 'Dataset 3', key: 'More', value: 18400 },
  { group: 'Dataset 3', key: 'Sold', value: 34210 },
  { group: 'Dataset 3', key: 'Restocking', value: 1400 },
  { group: 'Dataset 3', key: 'Misc', value: 42100 },
  { group: 'Dataset 4', key: 'Qty', value: 22000 },
  { group: 'Dataset 4', key: 'More', value: 1200 },
  { group: 'Dataset 4', key: 'Sold', value: 9000 },
  { group: 'Dataset 4', key: 'Restocking', value: 24000 },
  { group: 'Dataset 4', key: 'Misc', value: 3000 },
]

export const scatterDualAxesData: Record<string, any>[] = [
  { group: 'Orders', date: 'January', orderCount: 121 },
  { group: 'Orders', date: 'February', orderCount: 321 },
  { group: 'Orders', date: 'March', orderCount: 370 },
  { group: 'Orders', date: 'April', orderCount: 329 },
  { group: 'Orders', date: 'May', orderCount: 121 },
  { group: 'Products', date: 'January', productCount: 26100 },
  { group: 'Products', date: 'February', productCount: 25100 },
  { group: 'Products', date: 'March', productCount: 28100 },
  { group: 'Products', date: 'April', productCount: 15900 },
  { group: 'Products', date: 'May', productCount: 34100 },
]

export const scatterTimeSeriesData = lineTimeSeriesData

/**
 * The linear rows with the x value under `key` and the y value under `value` (Carbon keeps them
 * under `employees` / `sales`), which is where the ECharts and Semiotic presets read them.
 */
export const scatterLinearRowsData: ChartTabularData = doubleLinearScatterData.map(
  ({ group, employees, sales }) => ({ group, key: employees, value: sales }),
)

/**
 * The dual-axes rows with the month under `key` and the count under `value` (Carbon keeps them
 * under `orderCount` / `productCount`).
 */
export const scatterDualAxesRowsData: ChartTabularData = scatterDualAxesData.map(
  ({ group, date, orderCount, productCount }) => ({
    group,
    key: date,
    value: orderCount ?? productCount,
  }),
)
