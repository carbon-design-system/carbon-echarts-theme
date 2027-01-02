import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import ChoroplethMdx from '../content/choropleth.mdx'
import ChoroplethEchartsNotesMdx from '../content/choropleth.echarts.mdx'
import ChoroplethSemioticNotesMdx from '../content/choropleth.semiotic.mdx'
import { ChoroplethExampleList } from './ChoroplethExampleList'
import { ChoroplethSemioticTab } from './ChoroplethSemioticTab'

export function ChoroplethPage() {
  // ECharts re-inits a chart when the theme changes. A geo chart re-initialised inside the hidden
  // (zero-size) tab panel throws and stays blank, so its examples mount only while the tab is shown.
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  return (
    <ChartPage
      title="Choropleth"
      description="Encode a quantitative variable as color fill across geographic regions."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<ChoroplethMdx />}
      examples={
        <Tabs
          selectedIndex={selectedIndex}
          onChange={({ selectedIndex: i }) => setSelectedIndex(i)}
        >
          <TabList aria-label="Choropleth chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <ChoroplethEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="choropleth-echarts">
                {selectedIndex === 0 && <ChoroplethExampleList engine="echarts" />}
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <ChoroplethSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="choropleth-semiotic">
                <ChoroplethSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
