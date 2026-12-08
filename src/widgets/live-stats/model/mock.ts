import { MOCK_BTC_QUOTE } from '@/entities/market/model/mock-btc-quote';
export const MOCK_LIVE_STATS = {
  symbol: 'BTCUSDT',
  currency: 'USDT',
  stats: [
    {
      title: 'Current Price',
      value: MOCK_BTC_QUOTE.price,
      format: 'price',
      currency: 'USDT',
    },
    {
      title: '24h Change',
      value: MOCK_BTC_QUOTE.changePercent,
      format: 'percent',
    },
    {
      title: 'Session High',
      value: 67892.14,
      format: 'price',
    },
    {
      title: 'Session Low',
      value: 66792.32,
      format: 'price',
    },
    {
      title: 'Event Rate',
      value: '12 events/sec',
    },
    {
      title: 'Last Update',
      value: '14:50:32',
    },
  ],
} as const;
