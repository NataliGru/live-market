import { ArrowDown, ArrowUp } from 'lucide-react';

import { cn, getFormattedPercentChange } from '@/shared';

interface MarketChartHeaderPriceChangeProps {
  changePercentDaily: number;
}

export const MarketChartHeaderPriceChange = ({
  changePercentDaily,
}: MarketChartHeaderPriceChangeProps) => {
  const color =
    changePercentDaily > 0
      ? 'text-success'
      : changePercentDaily < 0
        ? 'text-danger'
        : 'text-text-secondary';
  const Arrow = changePercentDaily > 0 ? ArrowUp : ArrowDown;

  return (
    <div className='flex flex-col items-center gap-1'>
      <p className={cn('inline-flex gap-1 font-semibold', color)}>
        {changePercentDaily !== 0 && (
          <Arrow aria-hidden='true' strokeWidth={3} />
        )}
        {getFormattedPercentChange(changePercentDaily)}
      </p>

      <span className='text-text-secondary text-caption'>24h change</span>
    </div>
  );
};
