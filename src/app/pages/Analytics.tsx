import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export function Analytics() {
  const performanceData = [
    { date: 'Week 1', efficiency: 92, range: 345, charging: 85 },
    { date: 'Week 2', efficiency: 91, range: 342, charging: 83 },
    { date: 'Week 3', efficiency: 93, range: 348, charging: 87 },
    { date: 'Week 4', efficiency: 90, range: 340, charging: 82 },
    { date: 'Week 5', efficiency: 89, range: 335, charging: 80 },
    { date: 'Week 6', efficiency: 91, range: 342, charging: 84 },
    { date: 'Week 7', efficiency: 92, range: 344, charging: 86 },
    { date: 'Week 8', efficiency: 90, range: 338, charging: 83 },
  ];

  const usageData = [
    { month: 'Jan', cycles: 32, distance: 2340 },
    { month: 'Feb', cycles: 28, distance: 2180 },
    { month: 'Mar', cycles: 35, distance: 2520 },
    { month: 'Apr', cycles: 30, distance: 2280 },
    { month: 'May', cycles: 33, distance: 2410 },
    { month: 'Jun', cycles: 31, distance: 2350 },
  ];

  const handleExportData = () => {
    const data = { performanceData, usageData };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ev-analytics-data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Analytics data exported successfully');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Advanced Analytics</h1>
          <p className="text-zinc-400">Comprehensive performance insights and trends</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:bg-zinc-800 transition-all text-sm">
            <Calendar className="w-4 h-4 inline mr-2" />
            Last 30 Days
          </button>
          <button
            onClick={handleExportData}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-green-500/20"
          >
            Export Data
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6 xl:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Avg Efficiency</p>
                <p className="text-3xl font-bold text-white mb-2">91.2%</p>
                <div className="flex items-center gap-1 text-green-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+2.3%</span>
                </div>
              </div>
              <div className="p-3 bg-green-500/10 rounded-xl">
                <Activity className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 xl:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Total Distance</p>
                <p className="text-3xl font-bold text-white mb-2">14.1k km</p>
                <div className="flex items-center gap-1 text-blue-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+8.1%</span>
                </div>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 xl:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Charge Cycles</p>
                <p className="text-3xl font-bold text-white mb-2">189</p>
                <div className="flex items-center gap-1 text-orange-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12</span>
                </div>
              </div>
              <div className="p-3 bg-orange-500/10 rounded-xl">
                <Activity className="w-6 h-6 text-orange-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 xl:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Energy Saved</p>
                <p className="text-3xl font-bold text-white mb-2">$342</p>
                <div className="flex items-center gap-1 text-green-400 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+$45</span>
                </div>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Performance Trends</h3>
        <div className="bg-zinc-900/30 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/30">
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="rangeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
              <XAxis 
                dataKey="date" 
                stroke="#52525b"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#71717a' }}
              />
              <YAxis 
                stroke="#52525b"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#71717a' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: '12px',
                  color: '#fff',
                  padding: '12px',
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="efficiency" stroke="#10b981" fill="url(#efficiencyGradient)" strokeWidth={2} />
              <Area type="monotone" dataKey="charging" stroke="#3b82f6" fill="url(#rangeGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">Monthly Usage</h3>
            <div className="bg-zinc-900/30 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/30">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#52525b"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#71717a' }}
                  />
                  <YAxis 
                    stroke="#52525b"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#71717a' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      border: '1px solid #27272a',
                      borderRadius: '12px',
                      color: '#fff',
                      padding: '12px',
                    }}
                  />
                  <Bar dataKey="cycles" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">Distance Traveled</h3>
            <div className="bg-zinc-900/30 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/30">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#52525b"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#71717a' }}
                  />
                  <YAxis 
                    stroke="#52525b"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#71717a' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      border: '1px solid #27272a',
                      borderRadius: '12px',
                      color: '#fff',
                      padding: '12px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="distance" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ fill: '#10b981', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
