import { Brain, TrendingUp, Calendar, Zap, ArrowUp, ArrowDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function AIPrediction() {
  // Sparkline data
  const sparklineData1 = [
    { value: 82 }, { value: 84 }, { value: 83 }, { value: 85 }, { value: 86 }, 
    { value: 85 }, { value: 87 }, { value: 88 }
  ];
  
  const sparklineData2 = [
    { value: 12 }, { value: 11 }, { value: 10 }, { value: 9 }, { value: 9 }, 
    { value: 8 }, { value: 8 }, { value: 8 }
  ];
  
  const sparklineData3 = [
    { value: 88 }, { value: 89 }, { value: 90 }, { value: 89 }, { value: 91 }, 
    { value: 90 }, { value: 92 }, { value: 92 }
  ];

  const predictions = [
    {
      label: 'Next Month Health',
      value: '85%',
      confidence: 94,
      icon: TrendingUp,
      direction: 'down',
      change: '-2%',
      sparkline: sparklineData1,
      color: '#3b82f6',
    },
    {
      label: 'Optimal Replacement',
      value: '8 months',
      confidence: 88,
      icon: Calendar,
      direction: 'down',
      change: '-1 mo',
      sparkline: sparklineData2,
      color: '#8b5cf6',
    },
    {
      label: 'Performance Score',
      value: '92/100',
      confidence: 91,
      icon: Zap,
      direction: 'up',
      change: '+3',
      sparkline: sparklineData3,
      color: '#10b981',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-500/30 shadow-lg shadow-purple-500/20">
            <Brain className="w-6 h-6 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">AI Predictions</h3>
            <p className="text-sm text-zinc-400">Machine learning insights</p>
          </div>
        </div>

        <div className="space-y-4">
          {predictions.map((pred, index) => {
            const Icon = pred.icon;
            const DirectionIcon = pred.direction === 'up' ? ArrowUp : ArrowDown;
            
            return (
              <div
                key={index}
                className="bg-zinc-900/50 backdrop-blur-xl rounded-xl p-5 border border-zinc-800/50 hover:border-zinc-700/50 transition-all group relative overflow-hidden"
              >
                {/* Glassmorphism overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-blue-500/5 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="p-2 bg-zinc-800/50 rounded-lg">
                        <Icon className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm text-zinc-400 block mb-1">{pred.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-white">{pred.value}</span>
                          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            pred.direction === 'up' 
                              ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                              : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}>
                            <DirectionIcon className="w-3 h-3" />
                            {pred.change}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Sparkline */}
                    <div className="w-24 h-12 ml-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={pred.sparkline}>
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke={pred.color}
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Confidence bar with gradient */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-500 uppercase tracking-wide">Confidence</span>
                      <span className="text-zinc-300 font-semibold">{pred.confidence}%</span>
                    </div>
                    <div className="h-2 bg-zinc-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 rounded-full transition-all shadow-lg"
                        style={{ 
                          width: `${pred.confidence}%`,
                          boxShadow: `0 0 12px ${pred.color}40`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Model info */}
        <div className="mt-6 p-5 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 border border-blue-500/30 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-400 mb-1">Neural Network Model v2.4</p>
              <p className="text-xs text-zinc-400">Last trained: 2 hours ago • 247 data points analyzed</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">98.4%</p>
              <p className="text-xs text-zinc-400 uppercase tracking-wide">Accuracy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}