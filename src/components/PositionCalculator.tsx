import { useState } from 'react';
import { Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import { mockForecasts } from '../utils/mockData';

type RiskTolerance = 'conservative' | 'moderate' | 'aggressive';

export default function PositionCalculator() {
  const [selectedAsset, setSelectedAsset] = useState<'ETH' | 'BTC'>('ETH');
  const [capital, setCapital] = useState<string>('1000');
  const [riskTolerance, setRiskTolerance] = useState<RiskTolerance>('moderate');

  const forecast = mockForecasts.find(f => f.asset === selectedAsset)!;

  const calculatePosition = () => {
    const capitalAmount = parseFloat(capital) || 0;
    const riskMultipliers = {
      conservative: 0.5,
      moderate: 0.7,
      aggressive: 0.9,
    };

    const confidenceAdjustment = forecast.confidenceScore / 100;
    const positionSize = capitalAmount * riskMultipliers[riskTolerance] * confidenceAdjustment;
    
    const expectedReturn = positionSize * ((forecast.predicted30Day - forecast.currentPrice) / forecast.currentPrice);
    const worstCase = positionSize * -0.15; // Assume 15% worst case
    const probability = forecast.confidenceScore;

    return {
      positionSize: Math.round(positionSize),
      expectedReturn: Math.round(expectedReturn),
      worstCase: Math.round(worstCase),
      probability,
    };
  };

  const result = calculatePosition();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Position Size Calculator</h2>
        <p className="text-sm text-text-secondary">
          Calculate optimal investment based on AI forecast and risk tolerance
        </p>
      </div>

      <div className="glass-morphism rounded-xl p-6">
        {/* Asset Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Select Asset</label>
          <div className="grid grid-cols-2 gap-3">
            {mockForecasts.map((f) => (
              <button
                key={f.asset}
                onClick={() => setSelectedAsset(f.asset)}
                className={`p-4 rounded-lg transition-all ${
                  selectedAsset === f.asset
                    ? 'bg-primary text-white shadow-glow'
                    : 'bg-surface hover:bg-surface-elevated'
                }`}
              >
                <div className="font-semibold mb-1">{f.asset}</div>
                <div className="text-sm opacity-80">${f.currentPrice.toLocaleString()}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Capital Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Available Capital</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">$</span>
            <input
              type="number"
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
              className="w-full pl-8 pr-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="1000"
            />
          </div>
        </div>

        {/* Risk Tolerance */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Risk Tolerance</label>
          <div className="grid grid-cols-3 gap-3">
            {(['conservative', 'moderate', 'aggressive'] as RiskTolerance[]).map((risk) => (
              <button
                key={risk}
                onClick={() => setRiskTolerance(risk)}
                className={`p-3 rounded-lg capitalize transition-all ${
                  riskTolerance === risk
                    ? 'bg-primary text-white'
                    : 'bg-surface hover:bg-surface-elevated'
                }`}
              >
                {risk}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="bg-surface rounded-lg p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Calculation Results</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <span className="text-sm text-text-secondary">Recommended Position</span>
              <span className="text-xl font-bold text-primary">${result.positionSize.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <span className="text-sm text-text-secondary">Expected Return (30d)</span>
              <span className="text-xl font-bold text-success">+${result.expectedReturn.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <span className="text-sm text-text-secondary">Worst Case Scenario</span>
              <span className="text-xl font-bold text-danger">{result.worstCase.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
              <span className="text-sm text-text-secondary">Success Probability</span>
              <span className="text-xl font-bold text-primary">{result.probability}%</span>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-warning/10 border border-warning rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning mb-1">Risk Disclosure</p>
              <p className="text-text-secondary">
                This calculation is based on AI predictions and historical data. Cryptocurrency investments carry significant risk. Never invest more than you can afford to lose.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Execute Trade
          </button>
          <button className="px-4 py-3 glass-morphism rounded-lg font-medium hover:bg-surface-elevated transition-colors">
            Save Calculation
          </button>
        </div>
      </div>
    </div>
  );
}