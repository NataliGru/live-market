import type { MarketPair } from '@/entities/market/model/types';

import { WatchlistCard } from './watchlist-card';

export const WatchlistList = ({ pairs }: { pairs: MarketPair[] }) => {
  return (
    <ul className='flex max-w-70 flex-col gap-2'>
      {pairs.map((pair) => (
        <WatchlistCard key={pair.symbol} watchlistItem={pair} />
      ))}
    </ul>
  );
};
