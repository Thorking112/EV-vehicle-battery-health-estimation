import { useState } from 'react';
import { Clock, CheckCircle, AlertTriangle, XCircle, TrendingDown, Wrench } from 'lucide-react';
import { toast } from 'sonner';

type HistoryEvent = {
  id: number;
  type: string;
  title: string;
  description: string;
  timestamp: string;
  status: string;
  icon: typeof CheckCircle;
  color: string;
};

export function History() {
  const [selectedEvent, setSelectedEvent] = useState<HistoryEvent | null>(null);

  const handleViewDetails = (event: HistoryEvent) => {
    setSelectedEvent(event);
  };

  const closeDetails = () => setSelectedEvent(null);

  const events: HistoryEvent[] = [
    {
      id: 1,
      type: 'maintenance',
      title: 'Battery Calibration Completed',
      description: 'Automatic battery calibration process finished successfully',
      timestamp: '2 hours ago',
      status: 'success',
      icon: CheckCircle,
      color: '#10b981',
    },
    {
      id: 2,
      type: 'alert',
      title: 'Temperature Warning',
      description: 'Battery temperature exceeded 35°C during fast charging',
      timestamp: '5 hours ago',
      status: 'warning',
      icon: AlertTriangle,
      color: '#f59e0b',
    },
    {
      id: 3,
      type: 'diagnostic',
      title: 'Health Check Performed',
      description: 'Routine diagnostic scan completed - All systems normal',
      timestamp: '1 day ago',
      status: 'success',
      icon: CheckCircle,
      color: '#10b981',
    },
    {
      id: 4,
      type: 'degradation',
      title: 'Degradation Milestone',
      description: 'Battery health decreased to 87% capacity',
      timestamp: '2 days ago',
      status: 'info',
      icon: TrendingDown,
      color: '#3b82f6',
    },
    {
      id: 5,
      type: 'maintenance',
      title: 'Firmware Update',
      description: 'Battery management system updated to v2.4.1',
      timestamp: '3 days ago',
      status: 'success',
      icon: Wrench,
      color: '#8b5cf6',
    },
    {
      id: 6,
      type: 'alert',
      title: 'Cell Imbalance Detected',
      description: 'Cell 4 voltage deviation detected and corrected',
      timestamp: '5 days ago',
      status: 'warning',
      icon: AlertTriangle,
      color: '#f59e0b',
    },
    {
      id: 7,
      type: 'critical',
      title: 'Charge Cycle Limit Warning',
      description: 'Approaching recommended charge cycle threshold',
      timestamp: '1 week ago',
      status: 'critical',
      icon: XCircle,
      color: '#ef4444',
    },
    {
      id: 8,
      type: 'diagnostic',
      title: 'Monthly Health Report',
      description: 'Automated monthly battery health assessment completed',
      timestamp: '1 week ago',
      status: 'success',
      icon: CheckCircle,
      color: '#10b981',
    },
  ];

  const handleFilterEvents = () => {
    toast.success('Filter Events action triggered');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Event History</h1>
          <p className="text-zinc-400">Complete timeline of battery events and diagnostics</p>
        </div>
        <button
          onClick={handleFilterEvents}
          className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:bg-zinc-800 transition-all text-sm"
        >
          Filter Events
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 text-center shadow-xl">
            <div className="inline-flex p-3 bg-green-500/10 rounded-xl mb-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">124</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Success Events</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 text-center shadow-xl">
            <div className="inline-flex p-3 bg-yellow-500/10 rounded-xl mb-3">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">18</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Warnings</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 text-center shadow-xl">
            <div className="inline-flex p-3 bg-red-500/10 rounded-xl mb-3">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">3</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Critical</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 text-center shadow-xl">
            <div className="inline-flex p-3 bg-blue-500/10 rounded-xl mb-3">
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">145</p>
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Total Events</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Recent Events</h3>
        
        <div className="space-y-4">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={event.id}
                className="relative pl-8 pb-6 last:pb-0 border-l-2 border-zinc-800/50 hover:border-zinc-700/50 transition-all group"
              >
                {/* Timeline dot */}
                <div 
                  className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full shadow-lg"
                  style={{ 
                    backgroundColor: event.color,
                    boxShadow: `0 0 12px ${event.color}60`
                  }}
                />
                
                {/* Event card */}
                <div className="ml-6 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl p-5 hover:border-zinc-700/50 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div 
                        className="p-2.5 rounded-lg"
                        style={{ backgroundColor: `${event.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: event.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-white font-semibold">{event.title}</h4>
                          <span 
                            className="px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide"
                            style={{ 
                              color: event.color,
                              backgroundColor: `${event.color}20`,
                              border: `1px solid ${event.color}30`
                            }}
                          >
                            {event.type}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-400 mb-2">{event.description}</p>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Clock className="w-3 h-3" />
                          <span>{event.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleViewDetails(event)}
                      className="text-zinc-500 hover:text-white text-sm px-3 py-1 hover:bg-zinc-800/50 rounded transition-all"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <button className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all text-sm font-medium">
            Load More Events
          </button>
        </div>
      </div>

      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedEvent.title}</h2>
                <p className="text-sm text-zinc-400">{selectedEvent.type} event details</p>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                className="text-zinc-400 hover:text-white transition-colors p-1"
                aria-label="Close details"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-zinc-400">{selectedEvent.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Severity</p>
                  <p className="text-white font-semibold capitalize">{selectedEvent.status}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Time</p>
                  <p className="text-white font-semibold">{selectedEvent.timestamp}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeDetails}
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
