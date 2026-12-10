import { cn, getFormattedPercentChange, getFormattedPrice } from '@/shared';

export type StatsListItemProps = {
  title: string;
  currency?: string;
} & (
  | { format: 'price' | 'percent'; value: number }
  | { format?: undefined; value: string }
);

export const StatsListItem = ({
  title,
  value,
  format,
  currency,
}: StatsListItemProps) => {
  const textColor =
    cn(
      format === 'percent' && value > 0 && 'text-success',
      format === 'percent' && value < 0 && 'text-danger',
      format === 'percent' && value === 0 && 'text-text-secondary',
    ) || 'text-text-primary';
  const formattedValue =
    format === 'price'
      ? getFormattedPrice(value)
      : format === 'percent'
        ? getFormattedPercentChange(value)
        : value;

  return (
    <li className='border-border rounded-card flex flex-col gap-2 border-[0.5] px-2 py-2'>
      <h3 className='text-text-secondary text-sm'>{title}</h3>

      <div className='flex flex-row items-end gap-2'>
        <p className={cn(textColor, 'text-lg font-semibold')}>
          {formattedValue}
        </p>

        {currency && <p className='text-text-secondary text-sm'>{currency}</p>}
      </div>
    </li>
  );
};
