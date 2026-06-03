import { FileText, Download, Calendar, TrendingUp, Share2, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function Reports() {
  const navigate = useNavigate();
  const reports = [
    {
      id: 1,
      name: 'Monthly Health Report',
      description: 'Comprehensive battery health analysis for January 2026',
      date: 'Feb 1, 2026',
      type: 'Health',
      status: 'Ready',
      size: '2.4 MB',
    },
    {
      id: 2,
      name: 'Performance Analysis Q4 2025',
      description: 'Quarterly performance metrics and efficiency trends',
      date: 'Jan 5, 2026',
      type: 'Performance',
      status: 'Ready',
      size: '3.1 MB',
    },
    {
      id: 3,
      name: 'Degradation Forecast',
      description: 'AI-powered battery degradation prediction for next 12 months',
      date: 'Jan 15, 2026',
      type: 'Prediction',
      status: 'Ready',
      size: '1.8 MB',
    },
    {
      id: 4,
      name: 'Maintenance Log 2025',
      description: 'Complete maintenance history and service records',
      date: 'Dec 31, 2025',
      type: 'Maintenance',
      status: 'Ready',
      size: '4.2 MB',
    },
  ];

  const [scheduledReports, setScheduledReports] = useState([
    {
      name: 'Weekly Health Summary',
      frequency: 'Every Monday',
      nextRun: 'Mar 3, 2026',
      enabled: true,
    },
    {
      name: 'Monthly Performance Report',
      frequency: 'First of month',
      nextRun: 'Mar 1, 2026',
      enabled: true,
    },
    {
      name: 'Quarterly Analytics',
      frequency: 'Every 3 months',
      nextRun: 'Apr 1, 2026',
      enabled: false,
    },
  ]);

  const handleToggleSchedule = (index: number) => {
    setScheduledReports((prev) =>
      prev.map((schedule, idx) => {
        if (idx !== index) return schedule;
        const enabled = !schedule.enabled;
        toast.success(`Schedule ${schedule.name} ${enabled ? 'enabled' : 'disabled'}`);
        return { ...schedule, enabled };
      })
    );
  };

  const handleAddSchedule = () => {
    const newSchedule = {
      name: `Custom Report ${scheduledReports.length + 1}`,
      frequency: 'Every 2 weeks',
      nextRun: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      enabled: true,
    };

    setScheduledReports((prev) => [newSchedule, ...prev]);
    toast.success('New schedule added successfully');
  };

  const getTypeColor = (type: string) => {
    if (type === 'Health') return '#10b981';
    if (type === 'Performance') return '#3b82f6';
    if (type === 'Prediction') return '#8b5cf6';
    return '#f59e0b';
  };

  const handleAction = (action: string) => {
    toast.success(`${action} action triggered successfully`);
  };

  const handleViewReport = (report: (typeof reports)[number]) => {
    toast.success(`Viewing ${report.name}`);
  };

  const handleDownload = (report: (typeof reports)[number]) => {
    const fileName = `${report.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}.json`;
    const fileData = {
      name: report.name,
      description: report.description,
      date: report.date,
      type: report.type,
      status: report.status,
      size: report.size,
      downloadedAt: new Date().toISOString(),
      content: {
        summary: `This is the downloaded content for ${report.name}.`,
        metrics: {
          generatedReports: 1,
          totalSize: report.size,
        },
      },
    };

    const blob = new Blob([JSON.stringify(fileData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success(`${report.name} downloaded successfully`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Documentation</h1>
          <p className="text-zinc-400">Generate and manage battery health reports</p>
        </div>
        <button 
          onClick={() => navigate('/predict')}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-purple-500/20"
        >
          <FileText className="w-4 h-4 inline mr-2" />
          Run AI Forecast
        </button>
      </div>

      {/* Report Stats */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <FileText className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">24</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Total Reports</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">3</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Scheduled</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <Download className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">156</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Downloads</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-orange-500/10 rounded-xl">
                <TrendingUp className="w-6 h-6 text-orange-400" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">18.4 MB</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Total Size</p>
          </div>
        </div>
      </div>

      {/* Available Reports */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Available Reports</h3>
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="p-5 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl hover:border-zinc-700/50 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${getTypeColor(report.type)}20` }}
                  >
                    <FileText className="w-6 h-6" style={{ color: getTypeColor(report.type) }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-white font-semibold text-lg">{report.name}</h4>
                      <span 
                        className="px-2.5 py-0.5 rounded-lg text-xs font-semibold uppercase"
                        style={{ 
                          color: getTypeColor(report.type),
                          backgroundColor: `${getTypeColor(report.type)}20`,
                          border: `1px solid ${getTypeColor(report.type)}30`
                        }}
                      >
                        {report.type}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-3">{report.description}</p>
                    <div className="flex items-center gap-6 text-sm text-zinc-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {report.date}
                      </div>
                      <div>{report.size}</div>
                      <div className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-xs font-medium">
                        {report.status}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button 
                    type="button"
                    onClick={() => handleViewReport(report)}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-all group/btn cursor-pointer"
                    aria-label={`View ${report.name}`}
                  >
                    <Eye className="w-5 h-5 text-zinc-400 group-hover/btn:text-white" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleAction(`Share ${report.name}`)}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-all group/btn cursor-pointer"
                    aria-label={`Share ${report.name}`}
                  >
                    <Share2 className="w-5 h-5 text-zinc-400 group-hover/btn:text-white" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleDownload(report)}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-green-500/20"
                  >
                    <Download className="w-4 h-4 inline mr-1" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Scheduled Reports</h3>
          <button 
            onClick={handleAddSchedule}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:bg-zinc-800 transition-all text-sm"
          >
            Add Schedule
          </button>
        </div>
        <div className="space-y-3">
          {scheduledReports.map((schedule, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-5 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl hover:border-zinc-700/50 transition-all"
            >
              <div>
                <h4 className="text-white font-semibold mb-1">{schedule.name}</h4>
                <div className="flex items-center gap-4 text-sm text-zinc-400">
                  <span>Frequency: {schedule.frequency}</span>
                  <span>•</span>
                  <span>Next run: {schedule.nextRun}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleToggleSchedule(index)}
                  className={`relative w-14 h-7 rounded-full transition-all ${
                    schedule.enabled ? 'bg-green-500' : 'bg-zinc-700'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all ${
                      schedule.enabled ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
