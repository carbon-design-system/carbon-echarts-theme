import type { ChartTabularData } from '@carbon/echarts-theme'

export const lineData: ChartTabularData = [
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
  { group: 'Dataset 4', key: 'Restocking', value: 24000, audienceSize: 10 },
  { group: 'Dataset 4', key: 'Misc', value: 3000, audienceSize: 10 },
]

export const lineLongLabelData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Qty', value: 34200 },
  { group: 'Dataset 1', key: 'More', value: 23500 },
  { group: 'Dataset 1', key: 'Sold', value: 53100 },
  {
    group: 'Dataset 1',
    key: '347FEDE2F7403759069E5F84B65B49D2467D8914B5184738699259AA310EB0F9',
    value: 42300,
  },
  { group: 'Dataset 1', key: 'Misc', value: 12300 },
  { group: 'Dataset 2', key: 'Qty', value: 34200 },
  { group: 'Dataset 2', key: 'More', value: 53200 },
  { group: 'Dataset 2', key: 'Sold', value: 42300 },
  {
    group: 'Dataset 2',
    key: '347FEDE2F7403759069E5F84B65B49D2467D8914B5184738699259AA310EB0F9',
    value: 21400,
  },
  { group: 'Dataset 2', key: 'Misc', value: 0 },
  { group: 'Dataset 3', key: 'Qty', value: 41200 },
  { group: 'Dataset 3', key: 'More', value: 18400 },
  { group: 'Dataset 3', key: 'Sold', value: 34210 },
  {
    group: 'Dataset 3',
    key: '347FEDE2F7403759069E5F84B65B49D2467D8914B5184738699259AA310EB0F9',
    value: 1400,
  },
  { group: 'Dataset 3', key: 'Misc', value: 42100 },
  { group: 'LongLabelShouldBeTruncated', key: 'Qty', value: 22000 },
  { group: 'LongLabelShouldBeTruncated', key: 'More', value: 1200 },
  { group: 'LongLabelShouldBeTruncated', key: 'Sold', value: 9000 },
  {
    group: 'LongLabelShouldBeTruncated',
    key: '347FEDE2F7403759069E5F84B65B49D2467D8914B5184738699259AA310EB0F9',
    value: 24000,
    audienceSize: 10,
  },
  {
    group: 'LongLabelShouldBeTruncated',
    key: 'Misc',
    value: 3000,
    audienceSize: 10,
  },
]

export const lineSelectedGroupsData: ChartTabularData = [
  { group: 'Dataset 1', key: 'Qty', value: 34200 },
  { group: 'Dataset 1', key: 'More', value: 23500 },
  { group: 'Dataset 1', key: 'Sold', value: 53100 },
  { group: 'Dataset 1', key: 'Restocking', value: 42300 },
  { group: 'Dataset 1', key: 'Misc', value: 12300 },
  { group: 'Dataset 2', key: 'Qty', value: 34200 },
  { group: 'Dataset 2', key: 'More', value: 56000 },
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
  { group: 'Dataset 4', key: 'Restocking', value: 24000, audienceSize: 10 },
  { group: 'Dataset 4', key: 'Misc', value: 3000, audienceSize: 10 },
]

export const lineTimeSeriesData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-01-01', value: 50000 },
  { group: 'Dataset 1', date: '2023-01-05', value: 65000 },
  { group: 'Dataset 1', date: '2023-01-08', value: null },
  { group: 'Dataset 1', date: '2023-01-13', value: 49213 },
  { group: 'Dataset 1', date: '2023-01-17', value: 51213 },
  { group: 'Dataset 2', date: '2023-01-02', value: 0 },
  { group: 'Dataset 2', date: '2023-01-06', value: 57312 },
  { group: 'Dataset 2', date: '2023-01-08', value: 27432 },
  { group: 'Dataset 2', date: '2023-01-15', value: 70323 },
  { group: 'Dataset 2', date: '2023-01-19', value: 21300 },
  { group: 'Dataset 3', date: '2023-01-01', value: 40000 },
  { group: 'Dataset 3', date: '2023-01-05', value: null },
  { group: 'Dataset 3', date: '2023-01-08', value: 18000 },
  { group: 'Dataset 3', date: '2023-01-13', value: 39213 },
  { group: 'Dataset 3', date: '2023-01-17', value: 61213 },
  { group: 'Dataset 4', date: '2023-01-02', value: 20000 },
  { group: 'Dataset 4', date: '2023-01-06', value: 37312 },
  { group: 'Dataset 4', date: '2023-01-08', value: 51432 },
  { group: 'Dataset 4', date: '2023-01-15', value: 25332 },
  { group: 'Dataset 4', date: '2023-01-19', value: null },
]

export const lineTimeSeriesDenseData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-01-01T00:00:00.000Z', value: -10000 },
  { group: 'Dataset 1', date: '2023-01-01T05:00:00.000Z', value: -12000 },
  { group: 'Dataset 1', date: '2023-01-01T10:00:00.000Z', value: -14000 },
  { group: 'Dataset 1', date: '2023-01-02T00:00:00.000Z', value: -25000 },
  { group: 'Dataset 1', date: '2023-01-02T02:00:00.000Z', value: -26000 },
  { group: 'Dataset 1', date: '2023-01-03T00:00:00.000Z', value: -10000 },
  { group: 'Dataset 1', date: '2023-01-03T05:00:00.000Z', value: 10000 },
  { group: 'Dataset 1', date: '2023-01-03T10:00:00.000Z', value: 12000 },
  { group: 'Dataset 1', date: '2023-01-05T00:00:00.000Z', value: 45000 },
  { group: 'Dataset 1', date: '2023-01-07T00:00:00.000Z', value: 49000 },
  { group: 'Dataset 1', date: '2023-01-07T15:00:00.000Z', value: 45000 },
  { group: 'Dataset 1', date: '2023-01-09T00:00:00.000Z', value: 50000 },
  { group: 'Dataset 1', date: '2023-01-09T05:00:00.000Z', value: 52000 },
  { group: 'Dataset 1', date: '2023-01-09T15:00:00.000Z', value: 55000 },
  { group: 'Dataset 1', date: '2023-01-10T00:00:00.000Z', value: 50000 },
  { group: 'Dataset 1', date: '2023-01-12T00:00:00.000Z', value: 65000 },
  { group: 'Dataset 1', date: '2023-01-13T00:00:00.000Z', value: 80000 },
  { group: 'Dataset 1', date: '2023-01-14T10:00:00.000Z', value: 85000 },
  { group: 'Dataset 1', date: '2023-01-15T07:00:00.000Z', value: 90000 },
  { group: 'Dataset 1', date: '2023-01-15T18:00:00.000Z', value: 70000 },
  { group: 'Dataset 2', date: '2023-01-01T00:00:00.000Z', value: 20000 },
  { group: 'Dataset 2', date: '2023-01-01T03:00:00.000Z', value: 22000 },
  { group: 'Dataset 2', date: '2023-01-01T16:00:00.000Z', value: 24000 },
  { group: 'Dataset 2', date: '2023-01-02T00:00:00.000Z', value: 35000 },
  { group: 'Dataset 2', date: '2023-01-02T07:00:00.000Z', value: 36000 },
  { group: 'Dataset 2', date: '2023-01-03T00:00:00.000Z', value: 20000 },
  { group: 'Dataset 2', date: '2023-01-03T06:00:00.000Z', value: 20000 },
  { group: 'Dataset 2', date: '2023-01-03T18:00:00.000Z', value: 22000 },
  { group: 'Dataset 2', date: '2023-01-05T00:00:00.000Z', value: 62000 },
  { group: 'Dataset 2', date: '2023-01-06T00:00:00.000Z', value: 52000 },
  { group: 'Dataset 2', date: '2023-01-07T00:00:00.000Z', value: 52000 },
  { group: 'Dataset 2', date: '2023-01-07T15:00:00.000Z', value: 52000 },
  { group: 'Dataset 2', date: '2023-01-09T00:00:00.000Z', value: 60000 },
  { group: 'Dataset 2', date: '2023-01-09T05:00:00.000Z', value: 62000 },
  { group: 'Dataset 2', date: '2023-01-09T10:00:00.000Z', value: 62000 },
  { group: 'Dataset 2', date: '2023-01-12T00:00:00.000Z', value: 65000 },
  { group: 'Dataset 2', date: '2023-01-14T00:00:00.000Z', value: 40000 },
  { group: 'Dataset 2', date: '2023-01-15T05:00:00.000Z', value: 45000 },
  { group: 'Dataset 2', date: '2023-01-15T10:00:00.000Z', value: 35000 },
  { group: 'Dataset 2', date: '2023-01-15T18:00:00.000Z', value: 30000 },
]

export const timeSeriesDenseData = lineTimeSeriesDenseData

export const lineTimeSeriesFrenchLocaleData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-10-01', value: 10 },
  { group: 'Dataset 1', date: '2023-11-01', value: 10 },
  { group: 'Dataset 1', date: '2023-12-01', value: 10 },
  { group: 'Dataset 1', date: '2024-01-01', value: 10 },
  { group: 'Dataset 1', date: '2024-02-01', value: 10 },
  { group: 'Dataset 1', date: '2024-03-01', value: 10 },
  { group: 'Dataset 1', date: '2019-04-01', value: 10 },
]

export const frenchLocaleData = lineTimeSeriesFrenchLocaleData

export const lineTimeSeriesDataRotatedTicks: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-12-30', value: 32100 },
  { group: 'Dataset 1', date: '2023-12-31', value: 23500 },
  { group: 'Dataset 1', date: '2024-01-01', value: 53100 },
  { group: 'Dataset 1', date: '2024-01-02', value: 42300 },
  { group: 'Dataset 1', date: '2024-01-03', value: 12300 },
]

export const rotatedTicksData = lineTimeSeriesDataRotatedTicks

export const lineLogAxisData: ChartTabularData = [
  { group: 'Dataset 1', date: '2023-12-30', value: 300100 },
  { group: 'Dataset 1', date: '2023-12-31', value: 235000 },
  { group: 'Dataset 1', date: '2024-01-01', value: 153100 },
  { group: 'Dataset 1', date: '2024-01-02', value: 142300 },
  { group: 'Dataset 1', date: '2024-01-03', value: 82300 },
]

export const logAxisData = lineLogAxisData

export const lineTimeSeriesDualAxesData: Record<string, any>[] = [
  { group: 'Temperature', date: '2023-01-01', temp: 23 },
  { group: 'Temperature', date: '2023-02-01', temp: 15 },
  { group: 'Temperature', date: '2023-03-01', temp: 24 },
  { group: 'Temperature', date: '2023-04-01', temp: 33 },
  { group: 'Temperature', date: '2023-05-01', temp: 23 },
  { group: 'Temperature', date: '2023-06-01', temp: 32 },
  { group: 'Temperature', date: '2023-07-01', temp: 23 },
  { group: 'Rainfall', date: '2023-01-01', rainfall: 50 },
  { group: 'Rainfall', date: '2023-02-01', rainfall: 65 },
  { group: 'Rainfall', date: '2023-03-01', rainfall: 35 },
  { group: 'Rainfall', date: '2023-04-01', rainfall: 43 },
  { group: 'Rainfall', date: '2023-05-01', rainfall: 53 },
  { group: 'Rainfall', date: '2023-06-01', rainfall: 19 },
  { group: 'Rainfall', date: '2023-07-01', rainfall: 13 },
]

export const lineInterval15SecondData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-12-11T04:59:15.000Z', value: 15 },
  { group: 'Dataset 1', date: '2020-12-11T04:59:30.000Z', value: 15 },
  { group: 'Dataset 1', date: '2020-12-11T04:59:45.000Z', value: 7 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:00.000Z', value: 2 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:15.000Z', value: 9 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:30.000Z', value: 13 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:45.000Z', value: 8 },
]

export const lineIntervalMinuteData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-05-22T03:40:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T03:50:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T03:55:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:05:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:07:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:10:00.000Z', value: 10 },
]

export const lineInterval30MinuteData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-12-11T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T04:30:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T05:30:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T06:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T06:30:00.000Z', value: 10 },
]

export const lineIntervalHourlyData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-12-11T03:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T06:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T07:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T08:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T09:00:00.000Z', value: 10 },
]

export const lineIntervalDailyData: ChartTabularData = [
  { group: 'Dataset 1', date: '2019-12-30T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-12-31T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-02T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-03T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-04T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-05T05:00:00.000Z', value: 10 },
]

export const lineIntervalMonthlyData: ChartTabularData = [
  { group: 'Dataset 1', date: '2019-10-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-11-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-12-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-02-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-03-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-04-01T04:00:00.000Z', value: 10 },
]

export const lineIntervalQuarterlyData: ChartTabularData = [
  { group: 'Dataset 1', date: '2018-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-04-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-07-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-10-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-04-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-07-01T04:00:00.000Z', value: 10 },
]

export const lineIntervalYearlyData: ChartTabularData = [
  { group: 'Dataset 1', date: '1977-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1978-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1979-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1980-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1981-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1982-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1983-01-01T05:00:00.000Z', value: 10 },
]

export const lineIntervalSingleDatumData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-01-06T19:43:16.000Z', value: 10 },
]

export const lineIntervalTwoIdenticalLabelsData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-01-24T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-02-10T04:00:00.000Z', value: 10 },
]

export const lineIntervalAllPrimaryData: ChartTabularData = [
  { group: 'Dataset 1', date: '2020-01-23T06:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-29T06:00:00.000Z', value: 10 },
]

export const lineTimeSeriesZoomBarData: ChartTabularData = [
  { group: 'Dataset 1', date: '2019-01-01T05:00:00.000Z', value: 50000 },
  { group: 'Dataset 1', date: '2019-01-05T05:00:00.000Z', value: 65000 },
  { group: 'Dataset 1', date: '2019-01-08T05:00:00.000Z', value: null },
  { group: 'Dataset 1', date: '2019-01-13T05:00:00.000Z', value: 49213 },
  { group: 'Dataset 1', date: '2019-01-17T05:00:00.000Z', value: 51213 },
  { group: 'Dataset 2', date: '2019-01-02T05:00:00.000Z', value: 0 },
  { group: 'Dataset 2', date: '2019-01-06T05:00:00.000Z', value: 57312 },
  { group: 'Dataset 2', date: '2019-01-08T05:00:00.000Z', value: 27432 },
  { group: 'Dataset 2', date: '2019-01-15T05:00:00.000Z', value: 70323 },
  { group: 'Dataset 2', date: '2019-01-19T05:00:00.000Z', value: 21300 },
  { group: 'Dataset 3', date: '2019-01-01T05:00:00.000Z', value: 40000 },
  { group: 'Dataset 3', date: '2019-01-05T05:00:00.000Z', value: null },
  { group: 'Dataset 3', date: '2019-01-08T05:00:00.000Z', value: 18000 },
  { group: 'Dataset 3', date: '2019-01-13T05:00:00.000Z', value: 39213 },
  { group: 'Dataset 3', date: '2019-01-17T05:00:00.000Z', value: 61213 },
  { group: 'Dataset 4', date: '2019-01-02T05:00:00.000Z', value: 20000 },
  { group: 'Dataset 4', date: '2019-01-06T05:00:00.000Z', value: 37312 },
  { group: 'Dataset 4', date: '2019-01-08T05:00:00.000Z', value: 51432 },
  { group: 'Dataset 4', date: '2019-01-15T05:00:00.000Z', value: 25332 },
  { group: 'Dataset 4', date: '2019-01-19T05:00:00.000Z', value: null },
]

/**
 * The dual-axes rows with the value under `value` (Carbon keeps it under `temp` / `rainfall`),
 * which is where the ECharts and Semiotic presets read it.
 */
export const lineTimeSeriesDualAxesRowsData: ChartTabularData = lineTimeSeriesDualAxesData.map(
  ({ group, date, temp, rainfall }) => ({ group, date, value: temp ?? rainfall }),
)
