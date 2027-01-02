import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import MeterMdx from '../content/meter.mdx'
import MeterEchartsNotesMdx from '../content/meter.echarts.mdx'
import MeterSemioticNotesMdx from '../content/meter.semiotic.mdx'
import { MeterExampleList } from './MeterExampleList'
import { MeterSemioticTab } from './MeterSemioticTab'

export function MeterPage() {
  return (
    <ChartPage
      title="Meter"
      description="Display progress toward a known maximum on a linear scale."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<MeterMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Meter chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <MeterEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="meter-echarts">
                <MeterExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <MeterSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="meter-semiotic">
                <MeterSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
