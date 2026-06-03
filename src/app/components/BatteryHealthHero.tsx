import { Calendar } from 'lucide-react';

interface BatteryHealthHeroProps {
  health: number;
}

export function BatteryHealthHero({ health }: BatteryHealthHeroProps) {
  const radius = 140;
  const strokeWidth = 20;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (health / 100) * circumference;

  const getHealthColor = (value: number) => {
    if (value >= 80) return { primary: '#10b981', secondary: '#3b82f6' }; // green to blue
    if (value >= 60) return { primary: '#3b82f6', secondary: '#8b5cf6' }; // blue to purple
    if (value >= 40) return { primary: '#f59e0b', secondary: '#ef4444' }; // yellow to red
    return { primary: '#ef4444', secondary: '#dc2626' }; // red
  };

  const getHealthStatus = (value: number) => {
    if (value >= 80) return { label: 'Excellent', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' };
    if (value >= 60) return { label: 'Good', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' };
    if (value >= 40) return { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' };
    return { label: 'Critical', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
  };

  const getEstimatedLife = (value: number) => {
    if (value >= 80) return '5-7';
    if (value >= 60) return '3-5';
    if (value >= 40) return '1-3';
    return '< 1';
  };

  const colors = getHealthColor(health);
  const status = getHealthStatus(health);
  const estimatedLife = getEstimatedLife(health);

  return (
    <div className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl border border-zinc-800/50 p-12 overflow-hidden shadow-2xl">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-green-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Battery Health Status</h2>
          <p className="text-sm text-zinc-400">Live monitoring and diagnostics</p>
        </div>

        <div className="flex flex-col items-center">
          {/* Circular Health Indicator */}
          <div className="relative mb-8">
            {/* Outer glow ring */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-2xl scale-110"></div>
            
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90 relative z-10">
              {/* Background circle */}
              <circle
                stroke="#18181b"
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              {/* Gradient definition */}
              <defs>
                <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={colors.primary} />
                  <stop offset="100%" stopColor={colors.secondary} />
                </linearGradient>
              </defs>
              {/* Progress circle with gradient */}
              <circle
                stroke="url(#healthGradient)"
                fill="transparent"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ 
                  strokeDashoffset, 
                  transition: 'stroke-dashoffset 0.5s ease',
                  filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.5))'
                }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
            </svg>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-6xl font-bold bg-gradient-to-br from-green-400 to-blue-400 bg-clip-text text-transparent">
                {health}%
              </div>
              <div className={`text-xs font-medium mt-2 px-3 py-1 rounded-full border ${status.bg} ${status.border} ${status.color}`}>
                {status.label}
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-6 w-full max-w-2xl">
            <div className="text-center p-6 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all">
              <div className="text-3xl font-bold text-white mb-1">{health}%</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wide">Capacity</div>
            </div>
            
            <div className="text-center p-6 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Calendar className="w-5 h-5 text-blue-400" />
                <div className="text-3xl font-bold text-white">{estimatedLife}</div>
              </div>
              <div className="text-xs text-zinc-400 uppercase tracking-wide">Years Remaining</div>
            </div>
            
            <div className="text-center p-6 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all">
              <div className="text-3xl font-bold text-white">92%</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wide">Efficiency</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
