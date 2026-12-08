import type { RecentTrade } from '@/entities/market/model/types';
import { getFormattedPrice, getFormattedTradeTime } from '@/shared';
import { Table, TableBody } from '@/shared/components/ui/table';

import { TradesTableHeader } from './trades-table-header';
import { TradesTableRow } from './trades-table-row';

export const TradesTable = ({ trades }: { trades: RecentTrade[] }) => {
  return (
    <Table className='border-separate border-spacing-0'>
      <TradesTableHeader />
      <TableBody className='[&_tr:not(:last-child)>td]:border-b'>
        {trades.map((trade) => (
          <TradesTableRow
            key={trade.id}
            time={getFormattedTradeTime(trade.timestamp)}
            price={getFormattedPrice(trade.price)}
            quantity={trade.quantity}
            side={trade.side}
          />
        ))}
      </TableBody>
    </Table>
  );
};
