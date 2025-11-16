import { Bell, Shield, Wallet } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Settings</h2>
        <p className="text-sm text-text-secondary">
          Manage your preferences and notifications
        </p>
      </div>

      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Notification Preferences</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Signal Alerts</div>
              <div className="text-sm text-text-secondary">Get notified of buy/sell opportunities</div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Crash Warnings</div>
              <div className="text-sm text-text-secondary">Alerts when crash risk exceeds 30%</div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Daily Summary</div>
              <div className="text-sm text-text-secondary">Morning forecast digest</div>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Alert Thresholds</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Minimum Confidence Score</label>
            <input
              type="range"
              min="50"
              max="100"
              defaultValue="75"
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text-secondary mt-1">
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Wallet className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Subscription</h3>
        </div>

        <div className="bg-surface rounded-lg p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-semibold">Free Plan</div>
              <div className="text-sm text-text-secondary">3 signals per month</div>
            </div>
            <div className="text-2xl font-bold text-primary">$0</div>
          </div>
          <div className="text-sm text-text-secondary mb-4">
            Credits remaining: 2/3
          </div>
        </div>

        <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
          Upgrade to Premium - $9.99/month
        </button>
      </div>
    </div>
  );
}