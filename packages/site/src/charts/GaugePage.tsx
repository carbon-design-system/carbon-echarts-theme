import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import GaugeMdx from '../content/gauge.mdx'
import GaugeEchartsNotesMdx from '../content/gauge.echarts.mdx'
import GaugeSemioticNotesMdx from '../content/gauge.semiotic.mdx'
import { GaugeExampleList } from './GaugeExampleList'
import { GaugeSemioticTab } from './GaugeSemioticTab'

export function GaugePage() {
  return (
    <ChartPage
      title="Gauge"
      description="Display a single KPI value on a circular arc scale."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<GaugeMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Gauge chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <GaugeEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="gauge-echarts">
                <GaugeExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <GaugeSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="gauge-semiotic">
                <GaugeSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
