import { useState } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { mockForecasts, generateHistoricalData } from '../utils/mockData';
import ForecastChart from './ForecastChart';
import ConfidenceMeter from './ConfidenceMeter';

export default function Dashboard() {
  const [selectedAsset, setSelectedAsset] = useState<'ETH' | 'BTC'>('ETH');
  const forecast = mockForecasts.find(f => f.asset === selectedAsset)!;
  const historicalData = generateHistoricalData(selectedAsset);

  return (
    <div className="space-y-6">
      {/* Asset Selector */}
      <div className="flex gap-3">
        {mockForecasts.map((f) => (
          <button
            key={f.asset}
            onClick={() => setSelectedAsset(f.asset)}
            className={`flex-1 p-4 rounded-xl transition-all ${
              selectedAsset === f.asset
                ? 'bg-surface-elevated border-2 border-primary shadow-card-hover'
                : 'glass-morphism hover:bg-surface-elevated'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-lg">{f.asset}</span>
              <div className={`flex items-center gap-1 text-sm ${
                f.change24h > 0 ? 'text-success' : 'text-danger'
              }`}>
                {f.change24h > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {Math.abs(f.change24h)}%
              </div>
            </div>
            <div className="text-2xl font-bold">${f.currentPrice.toLocaleString()}</div>
            <div className="text-xs text-text-secondary mt-1">Current Price</div>
          </button>
        ))}
      </div>

      {/* Confidence Score */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Forecast Confidence</h3>
            <p className="text-sm text-text-secondary">Model reliability for {selectedAsset}</p>
          </div>
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <ConfidenceMeter score={forecast.confidenceScore} />
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-xs text-text-secondary mb-1">7-Day</div>
            <div className="text-lg font-semibold text-success">
              +{((forecast.predicted7Day - forecast.currentPrice) / forecast.currentPrice * 100).toFixed(1)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-text-secondary mb-1">30-Day</div>
            <div className="text-lg font-semibold text-success">
              +{((forecast.predicted30Day - forecast.currentPrice) / forecast.currentPrice * 100).toFixed(1)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-text-secondary mb-1">6-Month</div>
            <div className="text-lg font-semibold text-success">
              +{((forecast.predicted6Month - forecast.currentPrice) / forecast.currentPrice * 100).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Price Chart */}
      <div className="glass-morphism rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">6-Month Price Forecast</h3>
        <ForecastChart data={historicalData} asset={selectedAsset} />
      </div>

      {/* Prediction Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-morphism rounded-xl p-5">
          <div className="text-sm text-text-secondary mb-2">Target Range (30d)</div>
          <div className="text-2xl font-bold text-primary mb-1">
            ${forecast.lowerBound.toLocaleString()} - ${forecast.upperBound.toLocaleString()}
          </div>
          <div className="text-xs text-text-secondary">
            Confidence: {forecast.confidenceScore}%
          </div>
        </div>
        <div className="glass-morphism rounded-xl p-5">
          <div className="text-sm text-text-secondary mb-2">Expected Return</div>
          <div className="text-2xl font-bold text-success mb-1">
            +{((forecast.predicted30Day - forecast.currentPrice) / forecast.currentPrice * 100).toFixed(1)}%
          </div>
          <div className="text-xs text-text-secondary">
            Based on 30-day forecast
          </div>
        </div>
      </div>
    </div>
  );
}