import { AlertTriangle, CheckCircle, XCircle, Info, Thermometer, Zap, Activity, Shield } from 'lucide-react';

type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

interface RiskItem {
  title: string;
  description: string;
  level: RiskLevel;
  value: string;
  percentage: number;
  icon: typeof Thermometer;
}

export function RiskStatus() {
  const getRiskConfig = (level: RiskLevel) => {
    switch (level) {
      case 'low':
        return {
          color: '#10b981',
          bgColor: 'bg-green-500/5',
          borderColor: 'border-l-green-500',
          icon: CheckCircle,
        };
      case 'medium':
        return {
          color: '#3b82f6',
          bgColor: 'bg-blue-500/5',
          borderColor: 'border-l-blue-500',
          icon: Info,
        };
      case 'high':
        return {
          color: '#f59e0b',
          bgColor: 'bg-yellow-500/5',
          borderColor: 'border-l-yellow-500',
          icon: AlertTriangle,
        };
      case 'critical':
        return {
          color: '#ef4444',
          bgColor: 'bg-red-500/5',
          borderColor: 'border-l-red-500',
          icon: XCircle,
        };
    }
  };

  const risks: RiskItem[] = [
    {
      title: 'Temperature Risk',
      description: 'Operating temperature within normal range',
      level: 'low',
      value: 'Normal',
      percentage: 15,
      icon: Thermometer,
    },
    {
      title: 'Charge Cycle Risk',
      description: 'Moderate usage detected, monitor closely',
      level: 'medium',
      value: 'Moderate',
      percentage: 52,
      icon: Activity,
    },
    {
      title: 'Voltage Fluctuation',
      description: 'Slight variations detected in voltage readings',
      level: 'medium',
      value: 'Watch',
      percentage: 48,
      icon: Zap,
    },
    {
      title: 'Cell Imbalance',
      description: 'All cells balanced within tolerance',
      level: 'low',
      value: 'Optimal',
      percentage: 8,
      icon: Shield,
    },
  ];

  const overallRisk: RiskLevel = 'medium';
  const overallConfig = getRiskConfig(overallRisk);
  const OverallIcon = overallConfig.icon;

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/10 to-green-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-6">Risk Assessment</h3>

        {/* Overall Status - Enhanced */}
        <div className="mb-6 p-6 rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-blue-500/10 backdrop-blur-sm shadow-lg shadow-blue-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/20 rounded-xl shadow-lg shadow-blue-500/20">
                <OverallIcon className="w-8 h-8 text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wide mb-1">Overall Status</p>
                <p className="text-2xl font-bold text-white">System Health</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {overallRisk.toUpperCase()}
              </p>
              <p className="text-xs text-zinc-400 mt-1">Risk Level</p>
            </div>
          </div>
        </div>

        {/* Individual Risks */}
        <div className="space-y-3">
          {risks.map((risk, index) => {
            const config = getRiskConfig(risk.level);
            const StatusIcon = config.icon;
            const RiskIcon = risk.icon;
            
            return (
              <div
                key={index}
                className={`p-4 rounded-xl border-l-4 ${config.borderColor} ${config.bgColor} backdrop-blur-sm border border-zinc-800/50 hover:border-zinc-700/50 transition-all group`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-zinc-800/50 rounded-lg">
                      <RiskIcon className="w-4 h-4" style={{ color: config.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-white text-sm">{risk.title}</p>
                        <StatusIcon className="w-3.5 h-3.5" style={{ color: config.color }} />
                      </div>
                      <p className="text-xs text-zinc-400">{risk.description}</p>
                    </div>
                  </div>
                  <span
                    className="text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap ml-3 shadow-lg"
                    style={{ 
                      color: config.color,
                      backgroundColor: `${config.color}20`,
                      boxShadow: `0 0 12px ${config.color}20`
                    }}
                  >
                    {risk.value}
                  </span>
                </div>
                
                {/* Percentage bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 uppercase tracking-wide">Risk Level</span>
                    <span className="text-zinc-300 font-semibold">{risk.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800/50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${risk.percentage}%`,
                        backgroundColor: config.color,
                        boxShadow: `0 0 8px ${config.color}40`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Last updated */}
        <div className="mt-6 pt-4 border-t border-zinc-800/50 text-center">
          <p className="text-xs text-zinc-500">
            Last assessment: <span className="text-zinc-400 font-medium">2 minutes ago</span> • Next check in <span className="text-zinc-400 font-medium">5 minutes</span>
          </p>
        </div>
      </div>
    </div>
  );
}
