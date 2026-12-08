import { MOCK_LIVE_STATS } from '../model/mock';
import { StatsListItem } from './stats-list-item';

export const StatsList = () => {
  return (
    <ul className='flex flex-row flex-wrap gap-2 md:flex-col'>
      {MOCK_LIVE_STATS.stats.map((stat) => (
        <StatsListItem
          key={stat.title}
          title={stat.title}
          value={stat.value}
          shouldBeColored={stat?.shouldBeColored}
          currency={stat?.currency}
        />
      ))}
    </ul>
  );
};
