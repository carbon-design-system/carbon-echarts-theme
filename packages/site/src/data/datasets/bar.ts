import type { ChartTabularData } from '@carbon/echarts-theme'

export const simpleBarData: ChartTabularData = [
  { group: 'Qty', value: 65000 },
  { group: 'More', value: 29123 },
  { group: 'Sold', value: 35213 },
  { group: 'Restocking', value: 51213 },
  { group: 'Misc', value: 16932 },
]

export const simpleBarTimeSeriesData: ChartTabularData = [
  { group: 'Qty', date: '2023-01-01', value: 10000 },
  { group: 'More', date: '2023-01-02', value: 65000 },
  { group: 'Sold', date: '2023-01-03', value: 30000 },
  { group: 'Restocking', date: '2023-01-06', value: 49213 },
  { group: 'Misc', date: '2023-01-07', value: 51213 },
]

export const simpleBarTimeSeriesDataAlias = simpleBarTimeSeriesData

export const simpleBarDataCustomTicks: ChartTabularData = [
  { group: 'Group 1', value: 0.5 },
  { group: 'Group 2', value: 2 },
]

export const simpleBarTimeSeriesDenseData: ChartTabularData = [
  { group: 'data', date: '2023-02-01T10:10:00.000Z', value: 10000 },
  { group: 'data', date: '2023-02-01T10:12:04.000Z', value: 20001 },
  { group: 'data', date: '2023-02-01T10:14:08.000Z', value: 10002 },
  { group: 'data', date: '2023-02-01T10:15:08.000Z', value: 10062 },
  { group: 'data', date: '2023-02-01T10:17:12.000Z', value: 30003 },
  { group: 'data', date: '2023-02-01T10:18:16.000Z', value: 20004 },
  { group: 'data', date: '2023-02-01T10:19:20.000Z', value: 10005 },
  { group: 'data', date: '2023-02-01T10:22:24.000Z', value: 50006 },
  { group: 'data', date: '2023-02-01T10:24:24.000Z', value: 20006 },
  { group: 'data', date: '2023-02-01T10:26:28.000Z', value: 40007 },
  { group: 'data', date: '2023-02-01T10:27:32.000Z', value: 30008 },
  { group: 'data', date: '2023-02-01T10:30:36.000Z', value: 10000 },
  { group: 'data', date: '2023-02-01T10:32:36.000Z', value: 10000 },
  { group: 'data', date: '2023-02-01T10:35:40.000Z', value: 20000 },
  { group: 'data', date: '2023-02-01T10:36:44.000Z', value: 10000 },
  { group: 'data', date: '2023-02-01T10:37:48.000Z', value: 30000 },
  { group: 'data', date: '2023-02-01T10:40:52.000Z', value: 10000 },
]

export const floatingBarData: ChartTabularData = [
  { group: 'Qty', value: [30000, 65000] },
  { group: 'More', value: [15000, 29123] },
  { group: 'Sold', value: [22000, 35213] },
  { group: 'Restocking', value: [28000, 51213] },
  { group: 'Misc', value: [3000, 16932] },
]

export const floatingHorizontalBarData: ChartTabularData = [
  { group: 'Qty', value: [30000, 65000] },
  { group: 'More', value: [15000, 29123] },
  { group: 'Sold', value: [22000, 35213] },
  { group: 'Restocking', value: [28000, 51213] },
  { group: 'Misc', value: [3000, 36932] },
]

export const floatingHorizontalTimeSeriesData: ChartTabularData = [
  { group: 'Qty', date: '2023-01-01', value: [10000, 41000] },
  { group: 'More', date: '2023-01-02', value: [0, 65000] },
  { group: 'Sold', date: '2023-01-03', value: [0, 30000] },
  { group: 'Restocking', date: '2023-01-06', value: [22000, 69213] },
  { group: 'Misc', date: '2023-01-07', value: [3500, 71213] },
]

export const longLabelData: ChartTabularData = [
  { group: '6591DA8668C339B1B39297C61091E320C35391AB7AFC15B469F96B8A2DD0C231', value: 65000 },
  { group: '347FEDE2F7403759069E5F84B65B49D2467D8914B5184738699259AA310EB0F9', value: 29123 },
  { group: '232D788298773BB389DBB8FCE44D3FB4E878879BE7AFB0B303BCE0D56EBB92E2', value: 35213 },
  { group: '58B01AADFA87E5547A218B3C6CE3AF07B8DF7BAB9E12BF60FD2BBB739C46B86E', value: 51213 },
  { group: 'Qty', value: 16932 },
]
export const simpleHorizontalBarLongLabelData = longLabelData

export const groupedBarData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Qty', value: 65000 },
  { group: 'Dataset 1', key: 'More', value: -29123 },
  { group: 'Dataset 1', key: 'Sold', value: -35213 },
  { group: 'Dataset 1', key: 'Restocking', value: 51213 },
  { group: 'Dataset 1', key: 'Misc', value: 16932 },
  { group: 'Dataset 2', key: 'Qty', value: 32432 },
  { group: 'Dataset 2', key: 'More', value: -21312 },
  { group: 'Dataset 2', key: 'Sold', value: -56456 },
  { group: 'Dataset 2', key: 'Restocking', value: -21312 },
  { group: 'Dataset 2', key: 'Misc', value: 34234 },
  { group: 'Dataset 3', key: 'Qty', value: -12312 },
  { group: 'Dataset 3', key: 'More', value: 23232 },
  { group: 'Dataset 3', key: 'Sold', value: 34232 },
  { group: 'Dataset 3', key: 'Restocking', value: -12312 },
  { group: 'Dataset 3', key: 'Misc', value: -34234 },
  { group: 'Dataset 4', key: 'Qty', value: -32423 },
  { group: 'Dataset 4', key: 'More', value: 21313 },
  { group: 'Dataset 4', key: 'Sold', value: 64353 },
  { group: 'Dataset 4', key: 'Restocking', value: 24134 },
  { group: 'Dataset 4', key: 'Misc', value: 24134 },
]

export const groupedBarCompactData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Q1', value: 65000 },
  { group: 'Dataset 1', key: 'Q2', value: 29123 },
  { group: 'Dataset 1', key: 'Q4', value: 51213 },
  { group: 'Dataset 2', key: 'Q1', value: 32432 },
  { group: 'Dataset 2', key: 'Q3', value: 21312 },
  { group: 'Dataset 3', key: 'Q2', value: 23232 },
  { group: 'Dataset 3', key: 'Q3', value: 34232 },
  { group: 'Dataset 3', key: 'Q4', value: 12312 },
  { group: 'Dataset 4', key: 'Q1', value: 32423 },
  { group: 'Dataset 4', key: 'Q4', value: 24134 },
  { group: 'Dataset 5', key: 'Q2', value: 18500 },
  { group: 'Dataset 5', key: 'Q3', value: 42100 },
  { group: 'Dataset 6', key: 'Q1', value: 55600 },
]

export const groupedBarTimeSeriesData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-01-01', value: 10000 },
  { group: 'Dataset 1', date: '2023-01-02', value: 65000 },
  { group: 'Dataset 1', date: '2023-01-03', value: 30000 },
  { group: 'Dataset 1', date: '2023-01-06', value: 49213 },
  { group: 'Dataset 1', date: '2023-01-07', value: 51213 },
  { group: 'Dataset 2', date: '2023-01-01', value: 8000 },
  { group: 'Dataset 2', date: '2023-01-02', value: 67000 },
  { group: 'Dataset 2', date: '2023-01-03', value: 15000 },
  { group: 'Dataset 2', date: '2023-01-06', value: 51213 },
  { group: 'Dataset 2', date: '2023-01-07', value: 45213 },
]

export const groupedBarTimeSeriesDenseData: ChartTabularData = (() => {
  const rows: ChartTabularData = []
  for (let d = 1; d <= 31; d++) {
    const date = `2023-01-${String(d).padStart(2, '0')}`
    rows.push({ group: 'Dataset 1', date, value: 51213 })
    rows.push({ group: 'Dataset 2', date, value: 51213 })
  }
  rows[0].value = 10000
  rows[2].value = 65000
  rows[4].value = 30000
  rows[10].value = 49213
  rows[12].value = 51213
  rows[1].value = 8000
  rows[3].value = 67000
  rows[5].value = 15000
  return rows
})()

export const stackedBarData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Qty', value: 65000 },
  { group: 'Dataset 1', key: 'More', value: 29123 },
  { group: 'Dataset 1', key: 'Sold', value: 35213 },
  { group: 'Dataset 1', key: 'Restocking', value: 51213 },
  { group: 'Dataset 1', key: 'Misc', value: 16932 },
  { group: 'Dataset 2', key: 'Qty', value: 32432 },
  { group: 'Dataset 2', key: 'More', value: 21312 },
  { group: 'Dataset 2', key: 'Sold', value: 56456 },
  { group: 'Dataset 2', key: 'Restocking', value: 21312 },
  { group: 'Dataset 2', key: 'Misc', value: 34234 },
  { group: 'Dataset 3', key: 'Qty', value: 12312 },
  { group: 'Dataset 3', key: 'More', value: 23232 },
  { group: 'Dataset 3', key: 'Sold', value: 34232 },
  { group: 'Dataset 3', key: 'Restocking', value: 12312 },
  { group: 'Dataset 3', key: 'Misc', value: 34234 },
  { group: 'Dataset 4', key: 'Qty', value: 32423 },
  { group: 'Dataset 4', key: 'More', value: 21313 },
  { group: 'Dataset 4', key: 'Sold', value: 64353 },
  { group: 'Dataset 4', key: 'Restocking', value: 24134 },
  { group: 'Dataset 4', key: 'Misc', value: 32423 },
]

export const stackedBarNegativeData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Qty', value: 65000 },
  { group: 'Dataset 1', key: 'More', value: 29123 },
  { group: 'Dataset 1', key: 'Sold', value: 35213 },
  { group: 'Dataset 1', key: 'Restocking', value: 51213 },
  { group: 'Dataset 1', key: 'Misc', value: 16932 },
  { group: 'Dataset 2', key: 'Qty', value: 32432 },
  { group: 'Dataset 2', key: 'More', value: 21312 },
  { group: 'Dataset 2', key: 'Sold', value: 56456 },
  { group: 'Dataset 2', key: 'Restocking', value: 21312 },
  { group: 'Dataset 2', key: 'Misc', value: 34234 },
  { group: 'Dataset 3', key: 'Qty', value: 12312 },
  { group: 'Dataset 3', key: 'More', value: 23232 },
  { group: 'Dataset 3', key: 'Sold', value: 34232 },
  { group: 'Dataset 3', key: 'Restocking', value: 12312 },
  { group: 'Dataset 3', key: 'Misc', value: 34234 },
  { group: 'Dataset 4', key: 'Qty', value: -32423 },
  { group: 'Dataset 4', key: 'More', value: -21313 },
  { group: 'Dataset 4', key: 'Sold', value: -64353 },
  { group: 'Dataset 4', key: 'Restocking', value: -24134 },
  { group: 'Dataset 4', key: 'Misc', value: -32423 },
]

export const stackedBarTimeSeriesData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-01-01', value: 10000 },
  { group: 'Dataset 1', date: '2023-01-05', value: 65000 },
  { group: 'Dataset 1', date: '2023-01-08', value: 10000 },
  { group: 'Dataset 1', date: '2023-01-13', value: 49213 },
  { group: 'Dataset 1', date: '2023-01-17', value: 51213 },
  { group: 'Dataset 2', date: '2023-01-03', value: 75000 },
  { group: 'Dataset 2', date: '2023-01-06', value: 57312 },
  { group: 'Dataset 2', date: '2023-01-08', value: 21432 },
  { group: 'Dataset 2', date: '2023-01-15', value: 70323 },
  { group: 'Dataset 2', date: '2023-01-19', value: 21300 },
  { group: 'Dataset 3', date: '2023-01-01', value: 50000 },
  { group: 'Dataset 3', date: '2023-01-05', value: 15000 },
  { group: 'Dataset 3', date: '2023-01-08', value: 20000 },
  { group: 'Dataset 3', date: '2023-01-13', value: 39213 },
  { group: 'Dataset 3', date: '2023-01-17', value: 61213 },
  { group: 'Dataset 4', date: '2023-01-02', value: 10 },
  { group: 'Dataset 4', date: '2023-01-06', value: 37312 },
  { group: 'Dataset 4', date: '2023-01-08', value: 51432 },
  { group: 'Dataset 4', date: '2023-01-15', value: 40323 },
  { group: 'Dataset 4', date: '2023-01-19', value: 31300 },
]

export const stackedBarShortIntervalData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-01-01T08:05:06.111Z', value: 0 },
  { group: 'Dataset 1', date: '2023-01-01T08:05:06.222Z', value: 65000 },
  { group: 'Dataset 1', date: '2023-01-01T08:05:06.333Z', value: 10000 },
  { group: 'Dataset 1', date: '2023-01-01T08:05:06.444Z', value: 49213 },
  { group: 'Dataset 1', date: '2023-01-01T08:05:06.555Z', value: 0 },
  { group: 'Dataset 2', date: '2023-01-01T08:05:06.111Z', value: 0 },
  { group: 'Dataset 2', date: '2023-01-01T08:05:06.222Z', value: 57312 },
  { group: 'Dataset 2', date: '2023-01-01T08:05:06.333Z', value: 21432 },
  { group: 'Dataset 2', date: '2023-01-01T08:05:06.444Z', value: 70323 },
  { group: 'Dataset 2', date: '2023-01-01T08:05:06.555Z', value: 0 },
  { group: 'Dataset 3', date: '2023-01-01T08:05:06.111Z', value: 0 },
  { group: 'Dataset 3', date: '2023-01-01T08:05:06.222Z', value: 15000 },
  { group: 'Dataset 3', date: '2023-01-01T08:05:06.333Z', value: 20000 },
  { group: 'Dataset 3', date: '2023-01-01T08:05:06.444Z', value: 39213 },
  { group: 'Dataset 3', date: '2023-01-01T08:05:06.555Z', value: 0 },
  { group: 'Dataset 4', date: '2023-01-01T08:05:06.111Z', value: 0 },
  { group: 'Dataset 4', date: '2023-01-01T08:05:06.222Z', value: 37312 },
  { group: 'Dataset 4', date: '2023-01-01T08:05:06.333Z', value: 51432 },
  { group: 'Dataset 4', date: '2023-01-01T08:05:06.444Z', value: 40323 },
  { group: 'Dataset 4', date: '2023-01-01T08:05:06.555Z', value: 0 },
]
export const stackedBarShortIntervalTimeSeriesData = stackedBarShortIntervalData
