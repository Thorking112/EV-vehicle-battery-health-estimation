import { Battery, Thermometer, Zap, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function BatteryMonitor() {
  const cellData = [
    { cell: 'Cell 1', voltage: 3.82, temp: 31.2, status: 'good' },
    { cell: 'Cell 2', voltage: 3.81, temp: 32.1, status: 'good' },
    { cell: 'Cell 3', voltage: 3.83, temp: 31.8, status: 'good' },
    { cell: 'Cell 4', voltage: 3.79, temp: 33.5, status: 'warning' },
    { cell: 'Cell 5', voltage: 3.82, temp: 31.9, status: 'good' },
    { cell: 'Cell 6', voltage: 3.80, temp: 32.4, status: 'good' },
    { cell: 'Cell 7', voltage: 3.84, temp: 31.5, status: 'good' },
    { cell: 'Cell 8', voltage: 3.81, temp: 32.0, status: 'good' },
  ];

  const getStatusColor = (status: string) => {
    if (status === 'good') return '#10b981';
    if (status === 'warning') return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Battery Cell Monitor</h1>
        <p className="text-zinc-400">Real-time monitoring of individual battery cells</p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-500/10 rounded-xl border border-green-500/30">
                <Battery className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase">Total Capacity</p>
                <p className="text-2xl font-bold text-white">85.2 kWh</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/30">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase">Avg Voltage</p>
                <p className="text-2xl font-bold text-white">3.81 V</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-500/10 rounded-xl border border-orange-500/30">
                <Thermometer className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase">Avg Temp</p>
                <p className="text-2xl font-bold text-white">32.1 °C</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/30">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase">Cell Balance</p>
                <p className="text-2xl font-bold text-white">99.2%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cell Voltage Chart */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Cell Voltage Distribution</h3>
        <div className="bg-zinc-900/30 backdrop-blur-sm rounded-xl p-4 border border-zinc-800/30">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cellData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
              <XAxis 
                dataKey="cell" 
                stroke="#52525b"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#71717a' }}
              />
              <YAxis 
                stroke="#52525b"
                style={{ fontSize: '12px' }}
                domain={[3.7, 3.9]}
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
              <Bar dataKey="voltage" radius={[8, 8, 0, 0]}>
                {cellData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cell Details Table */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Detailed Cell Information</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left py-4 px-4 text-sm font-semibold text-zinc-400 uppercase tracking-wide">Cell</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-zinc-400 uppercase tracking-wide">Voltage</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-zinc-400 uppercase tracking-wide">Temperature</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-zinc-400 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {cellData.map((cell, index) => (
                <tr key={index} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                  <td className="py-4 px-4 text-white font-medium">{cell.cell}</td>
                  <td className="py-4 px-4 text-white">{cell.voltage} V</td>
                  <td className="py-4 px-4 text-white">{cell.temp} °C</td>
                  <td className="py-4 px-4">
                    <span 
                      className="px-3 py-1 rounded-lg text-xs font-semibold"
                      style={{ 
                        color: getStatusColor(cell.status),
                        backgroundColor: `${getStatusColor(cell.status)}20`,
                        border: `1px solid ${getStatusColor(cell.status)}30`
                      }}
                    >
                      {cell.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
