import { SlidersVertical } from 'lucide-react';

import { MOCK_RECENT_TRADES } from '../model/mock';
import { TradesTable } from './trades-table';

interface RecentTradesProps {
  tradePair: string;
}

export const RecentTrades = ({ tradePair }: RecentTradesProps) => {
  return (
    <section
      className='bg-surface text-text-primary rounded-card border-border flex w-full flex-col gap-5 border-[0.5] p-3 lg:p-5'
      data-testid='recent-trades'
    >
      <div className='flex flex-row gap-3'>
        <SlidersVertical className='text-text-secondary' />

        <h2 className='text-heading-md'>Recent Trades</h2>

        <p className='text-text-secondary self-end'>{tradePair}</p>
      </div>

      <TradesTable trades={MOCK_RECENT_TRADES} />
    </section>
  );
};
