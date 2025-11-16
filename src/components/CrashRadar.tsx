import { AlertTriangle, Shield, TrendingDown } from 'lucide-react';
import { mockForecasts } from '../utils/mockData';

export default function CrashRadar() {
  const getRiskLevel = (probability: number) => {
    if (probability >= 30) return { color: 'danger', label: 'High Risk', icon: AlertTriangle };
    if (probability >= 15) return { color: 'warning', label: 'Moderate Risk', icon: TrendingDown };
    return { color: 'success', label: 'Low Risk', icon: Shield };
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Crash Protection Radar</h2>
        <p className="text-sm text-text-secondary">
          Early warning system for major price drops
        </p>
      </div>

      {mockForecasts.map((forecast) => {
        const risk30 = getRiskLevel(forecast.crashProbability30Day);
        const risk90 = getRiskLevel(forecast.crashProbability90Day);

        return (
          <div key={forecast.asset} className="glass-morphism rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">{forecast.asset}</h3>
              <div className="text-right">
                <div className="text-sm text-text-secondary">Current Price</div>
                <div className="text-lg font-bold">${forecast.currentPrice.toLocaleString()}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* 30-Day Risk */}
              <div className="bg-surface rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <risk30.icon className={`w-5 h-5 text-${risk30.color}`} />
                  <span className="font-semibold">30-Day Risk</span>
                </div>
                <div className="relative">
                  <div className="w-32 h-32 mx-auto mb-4">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="hsl(240, 6%, 20%)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={`hsl(var(--color-${risk30.color}))`}
                        strokeWidth="8"
                        strokeDasharray={`${forecast.crashProbability30Day * 2.51} 251`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-3xl font-bold text-${risk30.color}`}>
                          {forecast.crashProbability30Day}%
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`text-center text-sm font-medium text-${risk30.color}`}>
                    {risk30.label}
                  </div>
                </div>
              </div>

              {/* 90-Day Risk */}
              <div className="bg-surface rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <risk90.icon className={`w-5 h-5 text-${risk90.color}`} />
                  <span className="font-semibold">90-Day Risk</span>
                </div>
                <div className="relative">
                  <div className="w-32 h-32 mx-auto mb-4">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="hsl(240, 6%, 20%)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={`hsl(var(--color-${risk90.color}))`}
                        strokeWidth="8"
                        strokeDasharray={`${forecast.crashProbability90Day * 2.51} 251`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-3xl font-bold text-${risk90.color}`}>
                          {forecast.crashProbability90Day}%
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`text-center text-sm font-medium text-${risk90.color}`}>
                    {risk90.label}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            {forecast.crashProbability90Day >= 30 && (
              <div className="bg-danger/10 border border-danger rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-danger mb-2">High Risk Detected</h4>
                    <p className="text-sm text-text-secondary mb-3">
                      Model detects elevated crash probability. Consider these protective actions:
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-danger">•</span>
                        <span>Move 30-40% of position to stablecoins</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-danger">•</span>
                        <span>Set stop-loss orders at key support levels</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-danger">•</span>
                        <span>Reduce leverage and avoid new long positions</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Historical Accuracy */}
      <div className="glass-morphism rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Historical Accuracy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">78%</div>
            <div className="text-sm text-text-secondary">30-Day Alerts</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">72%</div>
            <div className="text-sm text-text-secondary">90-Day Alerts</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">$2.4M</div>
            <div className="text-sm text-text-secondary">Protected Capital</div>
          </div>
        </div>
      </div>
    </div>
  );
}