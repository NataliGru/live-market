import { MOCK_MARKET_CHART } from '../model/mock';
import { MarketChartGraph } from './market-chart-graph';
import { MarketChartHeader } from './market-chart-header/market-chart-header';

export const MarketChart = () => {
  return (
    <section
      className='bg-surface text-text-primary rounded-card border-border flex w-full flex-col gap-10 border-[0.5] p-3 lg:gap-6 lg:p-5'
      data-testid='market-chart'
    >
      <MarketChartHeader market={MOCK_MARKET_CHART} />

      <MarketChartGraph chartPoints={MOCK_MARKET_CHART.chartData} />
    </section>
  );
};
