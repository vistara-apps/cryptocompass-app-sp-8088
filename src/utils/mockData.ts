export interface PriceForecast {
  asset: 'ETH' | 'BTC';
  currentPrice: number;
  predicted7Day: number;
  predicted30Day: number;
  predicted90Day: number;
  predicted6Month: number;
  confidenceScore: number;
  upperBound: number;
  lowerBound: number;
  crashProbability30Day: number;
  crashProbability90Day: number;
  change24h: number;
}

export interface SignalAlert {
  id: string;
  asset: 'ETH' | 'BTC';
  action: 'buy' | 'sell' | 'hold';
  confidenceScore: number;
  targetPriceRange: [number, number];
  timeframe: string;
  reasoning: string;
  timestamp: Date;
  isPremium: boolean;
}

export const mockForecasts: PriceForecast[] = [
  {
    asset: 'ETH',
    currentPrice: 2456.78,
    predicted7Day: 2650.00,
    predicted30Day: 2800.00,
    predicted90Day: 3100.00,
    predicted6Month: 3500.00,
    confidenceScore: 85,
    upperBound: 2750.00,
    lowerBound: 2550.00,
    crashProbability30Day: 18,
    crashProbability90Day: 25,
    change24h: 3.2,
  },
  {
    asset: 'BTC',
    currentPrice: 43250.00,
    predicted7Day: 44500.00,
    predicted30Day: 46000.00,
    predicted90Day: 48500.00,
    predicted6Month: 52000.00,
    confidenceScore: 72,
    upperBound: 45200.00,
    lowerBound: 43800.00,
    crashProbability30Day: 22,
    crashProbability90Day: 34,
    change24h: -1.5,
  },
];

export const mockSignals: SignalAlert[] = [
  {
    id: '1',
    asset: 'ETH',
    action: 'buy',
    confidenceScore: 85,
    targetPriceRange: [2650, 2800],
    timeframe: '14 days',
    reasoning: 'Strong bullish momentum detected. Technical indicators show oversold conditions with high probability of reversal. Historical patterns suggest 12% upside potential.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isPremium: false,
  },
  {
    id: '2',
    asset: 'BTC',
    action: 'hold',
    confidenceScore: 72,
    targetPriceRange: [43800, 45200],
    timeframe: '7 days',
    reasoning: 'Moderate confidence in current range. Wait for clearer directional signal before entering new positions.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    isPremium: true,
  },
  {
    id: '3',
    asset: 'ETH',
    action: 'buy',
    confidenceScore: 78,
    targetPriceRange: [2700, 2900],
    timeframe: '21 days',
    reasoning: 'Network activity increasing, institutional accumulation detected. Risk/reward ratio favorable for medium-term positions.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    isPremium: true,
  },
];

export const generateHistoricalData = (asset: 'ETH' | 'BTC', days: number = 180) => {
  const data = [];
  const basePrice = asset === 'ETH' ? 2000 : 40000;
  const volatility = asset === 'ETH' ? 100 : 2000;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const randomChange = (Math.random() - 0.5) * volatility;
    const trend = (days - i) * (volatility / days) * 0.3;
    const price = basePrice + trend + randomChange;
    
    data.push({
      date: date.toISOString().split('T')[0],
      actual: price,
      predicted: i < 30 ? price + (Math.random() - 0.5) * volatility * 0.2 : null,
      upperBound: i < 30 ? price + volatility * 0.3 : null,
      lowerBound: i < 30 ? price - volatility * 0.3 : null,
    });
  }
  
  return data;
};