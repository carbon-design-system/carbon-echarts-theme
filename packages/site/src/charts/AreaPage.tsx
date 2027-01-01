import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import AreaMdx from '../content/area.mdx'
import AreaEchartsNotesMdx from '../content/area.echarts.mdx'
import AreaSemioticNotesMdx from '../content/area.semiotic.mdx'
import { AreaExampleList } from './AreaExampleList'
import { AreaSemioticTab } from './AreaSemioticTab'

export function AreaPage() {
  return (
    <ChartPage
      title="Area"
      description="Show volume or cumulative totals over time."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<AreaMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Area chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <AreaEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="area-echarts">
                <AreaExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <AreaSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="area-semiotic">
                <AreaSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
