import { useState, useRef } from 'react';
import { Bell, BellOff, AlertTriangle, CheckCircle, Settings, Zap, Thermometer, Activity } from 'lucide-react';
import { toast } from 'sonner';

export function Alerts() {
  const [activeAlerts, setActiveAlerts] = useState([
    {
      id: 1,
      title: 'Temperature Threshold Exceeded',
      description: 'Battery temperature is above the safe operating limit',
      severity: 'critical',
      threshold: '35°C',
      current: '37.2°C',
      timestamp: '5 minutes ago',
      icon: Thermometer,
    },
    {
      id: 2,
      title: 'Cell Voltage Imbalance',
      description: 'Voltage difference detected between cells',
      severity: 'warning',
      threshold: '±0.05V',
      current: '0.08V',
      timestamp: '1 hour ago',
      icon: Zap,
    },
    {
      id: 3,
      title: 'High Charge Cycle Count',
      description: 'Approaching recommended maintenance interval',
      severity: 'info',
      threshold: '850 cycles',
      current: '847 cycles',
      timestamp: '2 hours ago',
      icon: Activity,
    },
  ]);

  const [alertConfig, setAlertConfig] = useState([
    {
      name: 'Temperature Warning',
      enabled: true,
      threshold: '35°C',
      icon: Thermometer,
      color: '#f59e0b',
    },
    {
      name: 'Voltage Alerts',
      enabled: true,
      threshold: '380-390V',
      icon: Zap,
      color: '#3b82f6',
    },
    {
      name: 'Health Degradation',
      enabled: true,
      threshold: '<80%',
      icon: Activity,
      color: '#ef4444',
    },
    {
      name: 'Maintenance Reminders',
      enabled: false,
      threshold: 'Every 1000 cycles',
      icon: Settings,
      color: '#8b5cf6',
    },
  ]);

  const configRef = useRef<HTMLDivElement>(null);

  const getSeverityColor = (severity: string) => {
    if (severity === 'critical') return { color: '#ef4444', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    if (severity === 'warning') return { color: '#f59e0b', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' };
    return { color: '#3b82f6', bg: 'bg-blue-500/10', border: 'border-blue-500/30' };
  };

  const handleConfigureAlerts = () => {
    configRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast.success('Opening alert configuration');
  };

  const handleAcknowledge = (alertId: number) => {
    setActiveAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
    toast.success('Alert acknowledged');
  };

  const handleDismiss = (alertId: number) => {
    setActiveAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
    toast.success('Alert dismissed');
  };

  const handleToggleAlertConfig = (index: number) => {
    setAlertConfig((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleEditAlertConfig = (index: number) => {
    const threshold = window.prompt('Set new threshold', alertConfig[index].threshold);
    if (threshold === null) return;
    setAlertConfig((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, threshold } : item
      )
    );
    toast.success(`${alertConfig[index].name} updated`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Alert Management</h1>
          <p className="text-zinc-400">Monitor and configure system alerts and notifications</p>
        </div>
        <button 
          type="button"
          onClick={handleConfigureAlerts}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-green-500/20"
        >
          <Settings className="w-4 h-4 inline mr-2" />
          Configure Alerts
        </button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/30 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-red-400 uppercase mb-2 font-semibold">Critical Alerts</p>
                <p className="text-4xl font-bold text-white">{activeAlerts.filter((item) => item.severity === 'critical').length}</p>
              </div>
              <div className="p-3 bg-red-500/20 rounded-xl">
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/30 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-yellow-400 uppercase mb-2 font-semibold">Warnings</p>
                <p className="text-4xl font-bold text-white">{activeAlerts.filter((item) => item.severity === 'warning').length}</p>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <Bell className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/30 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-400 uppercase mb-2 font-semibold">Info</p>
                <p className="text-4xl font-bold text-white">{activeAlerts.filter((item) => item.severity === 'info').length}</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <CheckCircle className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Active Alerts</h3>
        <div className="space-y-4">
          {activeAlerts.map((alert) => {
            const Icon = alert.icon;
            const severity = getSeverityColor(alert.severity);
            return (
              <div
                key={alert.id}
                className={`p-5 rounded-xl border ${severity.border} ${severity.bg} backdrop-blur-sm hover:border-opacity-70 transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${severity.color}30` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: severity.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-white font-semibold text-lg">{alert.title}</h4>
                      <span 
                        className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide"
                        style={{ 
                          color: severity.color,
                          backgroundColor: `${severity.color}30`,
                          border: `1px solid ${severity.color}50`
                        }}
                      >
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-3">{alert.description}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-zinc-500">Threshold: </span>
                        <span className="text-white font-medium">{alert.threshold}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">Current: </span>
                        <span className="text-white font-medium">{alert.current}</span>
                      </div>
                      <div className="text-zinc-500 ml-auto">{alert.timestamp}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      type="button"
                      onClick={() => handleAcknowledge(alert.id)}
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white text-sm transition-all"
                    >
                      Acknowledge
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleDismiss(alert.id)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-all"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alert Configuration */}
      <div ref={configRef} className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Alert Configuration</h3>
        <div className="space-y-4">
          {alertConfig.map((config, index) => {
            const Icon = config.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-between p-5 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl hover:border-zinc-700/50 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${config.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: config.color }} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{config.name}</h4>
                    <p className="text-sm text-zinc-400">Threshold: {config.threshold}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleToggleAlertConfig(index)}
                    className={`relative w-14 h-7 rounded-full transition-all ${
                      config.enabled ? 'bg-green-500' : 'bg-zinc-700'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all ${
                        config.enabled ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleEditAlertConfig(index)}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-all"
                  >
                    <Settings className="w-5 h-5 text-zinc-400 hover:text-white" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
