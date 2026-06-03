import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    positive: boolean;
  };
  color: string;
}

export function KPICard({ title, value, unit, icon: Icon, trend, color }: KPICardProps) {
  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all relative overflow-hidden group shadow-xl">
      {/* Hover glow effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ background: `radial-gradient(circle at top right, ${color}15, transparent)` }}
      ></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wide font-medium">{title}</p>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl font-bold text-white">{value}</span>
              <span className="text-sm text-zinc-400 font-medium">{unit}</span>
            </div>
            
            {trend && (
              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                    trend.positive 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  <span>{trend.positive ? '↑' : '↓'}</span>
                  <span>{Math.abs(trend.value)}%</span>
                </div>
                <span className="text-xs text-zinc-500">vs last week</span>
              </div>
            )}
          </div>
          
          <div
            className="p-3 rounded-xl shadow-lg relative"
            style={{ 
              backgroundColor: `${color}15`,
              boxShadow: `0 0 20px ${color}20`
            }}
          >
            <Icon 
              className="w-6 h-6" 
              style={{ 
                color,
                filter: `drop-shadow(0 0 8px ${color}80)`
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
