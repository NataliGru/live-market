import { StatsListItem, type StatsListItemProps } from './stats-list-item';

export const StatsList = ({
  stats,
}: {
  stats: readonly StatsListItemProps[];
}) => {
  return (
    <ul className='flex flex-row flex-wrap gap-2 md:flex-col'>
      {stats.map((stat) => (
        <StatsListItem key={stat.title} {...stat} />
      ))}
    </ul>
  );
};
