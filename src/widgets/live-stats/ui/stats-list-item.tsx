import { cn } from '@/shared';

interface StatsListItemProps {
  title: string;
  value: string | number;
  shouldBeColored?: boolean;
  currency?: string;
}

export const StatsListItem = ({
  title,
  value,
  shouldBeColored,
  currency,
}: StatsListItemProps) => {
  const textColor = !shouldBeColored
    ? 'text-text-primary'
    : typeof value === 'number' && value > 0
      ? 'text-success'
      : 'text-danger';

  const percentageChangeSign = !shouldBeColored
    ? ''
    : typeof value === 'number' && value > 0
      ? '+'
      : '-';

  return (
    <li className='border-border rounded-card flex flex-col gap-2 border-[0.5] px-2 py-2'>
      <h3 className='text-text-secondary text-sm'>{title}</h3>

      <div className='flex flex-row items-end gap-2'>
        <p className={cn(textColor, 'text-lg font-semibold')}>
          {percentageChangeSign}
          {value}
          {percentageChangeSign ? '%' : ''}
        </p>

        {currency && <p className='text-text-secondary text-sm'>{currency}</p>}
      </div>
    </li>
  );
};
