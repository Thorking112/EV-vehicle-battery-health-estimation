import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { month: 'Jan', health: 98, predicted: 98, range: [96, 100] },
  { month: 'Feb', health: 97, predicted: 97, range: [95, 99] },
  { month: 'Mar', health: 96, predicted: 96, range: [94, 98] },
  { month: 'Apr', health: 94, predicted: 94.5, range: [92, 96] },
  { month: 'May', health: 93, predicted: 93, range: [91, 95] },
  { month: 'Jun', health: 91, predicted: 91.5, range: [89, 93] },
  { month: 'Jul', health: 89, predicted: 90, range: [87, 91] },
  { month: 'Aug', health: 87, predicted: 88, range: [85, 89] },
  { month: 'Sep', health: null, predicted: 85, range: [83, 87] },
  { month: 'Oct', health: null, predicted: 83, range: [81, 85] },
  { month: 'Nov', health: null, predicted: 81, range: [79, 83] },
  { month: 'Dec', health: null, predicted: 79, range: [77, 81] },
];

export function DegradationChart() {
  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Battery Degradation Analysis</h3>
            <p className="text-sm text-zinc-400 mt-1">Historical data and AI-powered predictions</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50"></div>
              <span className="text-xs text-zinc-400 font-medium">Actual Health</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
              <span className="text-xs text-zinc-400 font-medium">AI Prediction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500/30 rounded-full border border-purple-500"></div>
              <span className="text-xs text-zinc-400 font-medium">Confidence Range</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/30 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/30">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="predictGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
              <XAxis 
                dataKey="month" 
                stroke="#52525b"
                style={{ fontSize: '12px', fontWeight: '500' }}
                tick={{ fill: '#71717a' }}
              />
              <YAxis 
                stroke="#52525b"
                style={{ fontSize: '12px', fontWeight: '500' }}
                domain={[70, 100]}
                tick={{ fill: '#71717a' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: '12px',
                  color: '#fff',
                  padding: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                }}
                labelStyle={{ color: '#a1a1aa', marginBottom: '8px' }}
              />
              
              {/* Area under actual health */}
              <Area
                type="monotone"
                dataKey="health"
                stroke="none"
                fill="url(#healthGradient)"
              />
              
              {/* Actual health line */}
              <Line
                type="monotone"
                dataKey="health"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ 
                  fill: '#10b981', 
                  r: 5,
                  strokeWidth: 2,
                  stroke: '#18181b'
                }}
                activeDot={{ 
                  r: 7,
                  fill: '#10b981',
                  stroke: '#18181b',
                  strokeWidth: 3,
                  filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.8))'
                }}
              />
              
              {/* Area under prediction */}
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="none"
                fill="url(#predictGradient)"
              />
              
              {/* Prediction line */}
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#3b82f6"
                strokeWidth={3}
                strokeDasharray="8 4"
                dot={{ 
                  fill: '#3b82f6', 
                  r: 5,
                  strokeWidth: 2,
                  stroke: '#18181b'
                }}
                activeDot={{ 
                  r: 7,
                  fill: '#3b82f6',
                  stroke: '#18181b',
                  strokeWidth: 3,
                  filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.8))'
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stats below chart */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="text-center p-4 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50">
            <div className="text-2xl font-bold text-green-400 mb-1">87%</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wide">Current Health</div>
          </div>
          <div className="text-center p-4 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50">
            <div className="text-2xl font-bold text-blue-400 mb-1">79%</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wide">Predicted (Dec)</div>
          </div>
          <div className="text-center p-4 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50">
            <div className="text-2xl font-bold text-red-400 mb-1">-11%</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wide">Total Degradation</div>
          </div>
          <div className="text-center p-4 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50">
            <div className="text-2xl font-bold text-purple-400 mb-1">1.8%</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wide">Avg Monthly Loss</div>
          </div>
        </div>
      </div>
    </div>
  );
}
