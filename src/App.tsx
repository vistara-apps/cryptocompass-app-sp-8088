import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Compass, TrendingUp, Shield, Calculator, Bell } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SignalAlerts from './components/SignalAlerts';
import CrashRadar from './components/CrashRadar';
import PositionCalculator from './components/PositionCalculator';
import Settings from './components/Settings';

type Tab = 'dashboard' | 'signals' | 'radar' | 'calculator' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { isConnected } = useAccount();

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Forecast', icon: TrendingUp },
    { id: 'signals' as Tab, label: 'Signals', icon: Bell },
    { id: 'radar' as Tab, label: 'Crash Radar', icon: Shield },
    { id: 'calculator' as Tab, label: 'Calculator', icon: Calculator },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-glow">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">CryptoCompass</h1>
                <p className="text-xs text-text-secondary">AI-Powered Forecasting</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-glow mb-6">
              <Compass className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-3">Welcome to CryptoCompass</h2>
            <p className="text-text-secondary max-w-md mb-8">
              Know when to buy, sell, or hold—backed by AI forecasts. Connect your wallet to get started.
            </p>
            <ConnectButton />
          </div>
        ) : (
          <>
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-glow'
                        : 'glass-morphism text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="animate-[fadeIn_0.3s_ease-in-out]">
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'signals' && <SignalAlerts />}
              {activeTab === 'radar' && <CrashRadar />}
              {activeTab === 'calculator' && <PositionCalculator />}
              {activeTab === 'settings' && <Settings />}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;