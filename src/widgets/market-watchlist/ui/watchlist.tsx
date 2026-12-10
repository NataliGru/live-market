import { MOCK_MARKET_PAIRS } from '../model/mock';
import { WatchlistList } from './watchlist-list';

export const Watchlist = () => {
  return (
    <section
      className='bg-surface text-text-primary rounded-card border-border hidden border-[0.5] p-3 lg:block lg:p-5'
      data-testid='watchlist'
    >
      <h3 className='sm:text-heading-sm lg:text-heading-md text-md font-medium'>
        Watchlist
      </h3>

      <WatchlistList pairs={MOCK_MARKET_PAIRS} />
    </section>
  );
};
