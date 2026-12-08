import { MOCK_BTC_QUOTE } from '@/entities/market/model/mock-btc-quote';
import { MarketPair } from '@/entities/market/model/types';

export const MOCK_MARKET_PAIRS: MarketPair[] = [
  {
    symbol: 'BTCUSDT',
    pair: 'BTC/USDT',
    name: 'Bitcoin',
    ...MOCK_BTC_QUOTE,
    sparkline: [100, 102, 201, 105, 103, 108],
    iconUrl: '/market-icons/BTC.svg',
  },
  {
    symbol: 'ETHUSDT',
    pair: 'ETH/USDT',
    name: 'Ethereum',
    price: 3245.18,
    changePercent: -1.32,
    sparkline: [180, 82, 79, 24, 83, 86],
    iconUrl: '/market-icons/ETH.svg',
  },
  {
    symbol: 'BNBUSDT',
    pair: 'BNB/USDT',
    name: 'BNB',
    price: 612.48,
    changePercent: 0.84,
    sparkline: [603, 605, 604, 609, 611, 612.48],
    iconUrl: '/market-icons/BNB.svg',
  },
  {
    symbol: 'SOLUSDT',
    pair: 'SOL/USDT',
    name: 'Solana',
    price: 148.63,
    changePercent: 3.21,
    sparkline: [143, 145, 144, 146, 147, 148.63],
    iconUrl: '/market-icons/SOLsvg.svg',
  },
  {
    symbol: 'ADAUSDT',
    pair: 'ADA/USDT',
    name: 'Cardano',
    price: 0.4521,
    changePercent: -0.76,
    sparkline: [0.456, 0.455, 0.457, 0.454, 0.453, 0.4521],
    iconUrl: '/market-icons/ADA.svg',
  },
  {
    symbol: 'DOGEUSDT',
    pair: 'DOGE/USDT',
    name: 'Dogecoin',
    price: 0.1428,
    changePercent: 0,
    sparkline: [0.1428, 0.143, 0.1425, 0.1432, 0.1429, 0.1428],
    iconUrl: '/market-icons/DOGE.svg',
  },
];
