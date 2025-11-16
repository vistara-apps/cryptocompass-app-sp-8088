import { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Lock, Clock } from 'lucide-react';
import { mockSignals } from '../utils/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function SignalAlerts() {
  const [unlockedSignals, setUnlockedSignals] = useState<Set<string>>(new Set(['1']));
  const [isUnlocking, setIsUnlocking] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const handleUnlock = async (signalId: string) => {
    setIsUnlocking(signalId);
    try {
      await createSession('$0.50');
      setUnlockedSignals(prev => new Set([...prev, signalId]));
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsUnlocking(null);
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'buy': return <TrendingUp className="w-5 h-5" />;
      case 'sell': return <TrendingDown className="w-5 h-5" />;
      default: return <Minus className="w-5 h-5" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'buy': return 'border-success text-success bg-success/10';
      case 'sell': return 'border-danger text-danger bg-danger/10';
      default: return 'border-warning text-warning bg-warning/10';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Signal Alerts</h2>
          <p className="text-sm text-text-secondary mt-1">
            AI-generated buy/sell opportunities
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-text-secondary">Free Credits</div>
          <div className="text-2xl font-bold text-primary">2/3</div>
        </div>
      </div>

      <div className="space-y-4">
        {mockSignals.map((signal) => {
          const isUnlocked = unlockedSignals.has(signal.id);
          const isLocked = signal.isPremium && !isUnlocked;

          return (
            <div
              key={signal.id}
              className={`glass-morphism rounded-xl p-5 transition-all ${
                isLocked ? 'opacity-75' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center ${getActionColor(signal.action)}`}>
                    {getActionIcon(signal.action)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{signal.asset}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase ${getActionColor(signal.action)}`}>
                        {signal.action}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                      <Clock className="w-3 h-3" />
                      {new Date(signal.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary">Confidence</div>
                  <div className="text-2xl font-bold text-primary">{signal.confidenceScore}%</div>
                </div>
              </div>

              {isLocked ? (
                <div className="bg-surface rounded-lg p-4 text-center">
                  <Lock className="w-8 h-8 text-text-secondary mx-auto mb-2" />
                  <p className="text-sm text-text-secondary mb-3">
                    Premium signal - Unlock to view full details
                  </p>
                  <button
                    onClick={() => handleUnlock(signal.id)}
                    disabled={isUnlocking === signal.id}
                    className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
                  >
                    {isUnlocking === signal.id ? 'Processing...' : 'Unlock for $0.50'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-text-secondary mb-1">Target Range</div>
                      <div className="font-semibold">
                        ${signal.targetPriceRange[0].toLocaleString()} - ${signal.targetPriceRange[1].toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-text-secondary mb-1">Timeframe</div>
                      <div className="font-semibold">{signal.timeframe}</div>
                    </div>
                  </div>

                  <div className="bg-surface rounded-lg p-4 mb-4">
                    <div className="text-xs text-text-secondary mb-2">AI Analysis</div>
                    <p className="text-sm leading-relaxed">{signal.reasoning}</p>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                      Calculate Position
                    </button>
                    <button className="px-4 py-2.5 glass-morphism rounded-lg font-medium hover:bg-surface-elevated transition-colors">
                      Set Alert
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}