import { ChartColumnStacked } from 'lucide-react';

import { MOCK_LIVE_STATS } from '../model/mock';
import { StatsList } from './stats-list';

export const LiveStats = () => {
  return (
    <section
      className='bg-surface text-text-primary rounded-card border-border flex flex-col gap-3 border-[0.5] p-3 lg:p-5'
      data-testid='live-stats'
    >
      <div className='hidden flex-row items-center gap-3 md:flex'>
        <ChartColumnStacked />

        <p className='text-heading-sm lg:text-heading-md'>Live Stats</p>
      </div>

      <StatsList stats={MOCK_LIVE_STATS.stats} />
    </section>
  );
};
