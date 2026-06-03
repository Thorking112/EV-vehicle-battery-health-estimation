interface BatteryHealthIndicatorProps {
  health: number;
}

export function BatteryHealthIndicator({ health }: BatteryHealthIndicatorProps) {
  const radius = 120;
  const strokeWidth = 16;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (health / 100) * circumference;

  const getHealthColor = (value: number) => {
    if (value >= 80) return '#10b981'; // green
    if (value >= 60) return '#3b82f6'; // blue
    if (value >= 40) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getHealthStatus = (value: number) => {
    if (value >= 80) return 'Excellent';
    if (value >= 60) return 'Good';
    if (value >= 40) return 'Fair';
    return 'Critical';
  };

  const color = getHealthColor(health);
  const status = getHealthStatus(health);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-zinc-900 rounded-xl border border-zinc-800">
      <div className="relative">
        <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            stroke="#27272a"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress circle */}
          <circle
            stroke={color}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease' }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-bold text-white">{health}%</div>
          <div className="text-sm font-medium mt-1" style={{ color }}>
            {status}
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-lg font-semibold text-white">Overall Battery Health</h3>
        <p className="text-sm text-zinc-400 mt-1">Based on 247 data points</p>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 w-full">
        <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
          <div className="text-xs text-zinc-400">Capacity</div>
          <div className="text-lg font-semibold text-white mt-1">{health}%</div>
        </div>
        <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
          <div className="text-xs text-zinc-400">Efficiency</div>
          <div className="text-lg font-semibold text-white mt-1">94%</div>
        </div>
        <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
          <div className="text-xs text-zinc-400">SOH</div>
          <div className="text-lg font-semibold text-white mt-1">92%</div>
        </div>
      </div>
    </div>
  );
}
