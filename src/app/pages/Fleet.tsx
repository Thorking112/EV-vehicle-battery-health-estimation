import { Car, Battery, MapPin, TrendingUp, AlertCircle, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export interface Vehicle {
  id: string;
  name: string;
  location: string;
  health: number;
  status: string;
  mileage: string;
  last_charge: string;
  driver: string;
}

export function Fleet() {
  const { user } = useAuth();
  const userName = user?.email?.split('@')[0] || 'User';
  
  const [loading, setLoading] = useState(true);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [newVehicle, setNewVehicle] = useState({
    name: '',
    location: '',
    mileage: '',
    driver: userName
  });

  const fetchVehicles = async () => {
    if (!user) return;
    const { data } = await supabase.from('vehicles').select('*').eq('user_id', user.id).order('created_at', { ascending: true });
    setVehicles(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, [user]);

  const handleAction = (actionName: string) => {
    toast.success(`${actionName} action triggered successfully`);
  };

  const handleViewDetails = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowDetails(true);
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    // Validate
    if(!newVehicle.name || !newVehicle.location || !newVehicle.mileage || !newVehicle.driver) {
      toast.error('Please fill out all fields');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('vehicles').insert({
        user_id: user.id,
        name: newVehicle.name,
        location: newVehicle.location,
        mileage: newVehicle.mileage,
        driver: newVehicle.driver,
        health: 100, // Initial perfect health
        status: 'active',
        last_charge: 'Just now'
      });

      if (error) throw error;
      
      toast.success('Vehicle successfully added to your fleet!');
      setShowModal(false);
      setNewVehicle({ ...newVehicle, name: '', location: '', mileage: '' });
      fetchVehicles(); // Refresh UI
    } catch (error: any) {
      toast.error(`Error adding vehicle: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
      </div>
    );
  }

  const getHealthColor = (health: number) => {
    if (health >= 85) return '#10b981';
    if (health >= 70) return '#f59e0b';
    return '#ef4444';
  };

  const getStatusConfig = (status: string) => {
    if (status === 'active') return { color: '#10b981', label: 'Active', bg: 'bg-green-500/10', border: 'border-green-500/30' };
    if (status === 'warning') return { color: '#f59e0b', label: 'Warning', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' };
    return { color: '#ef4444', label: 'Critical', bg: 'bg-red-500/10', border: 'border-red-500/30' };
  };

  const fleetStats = {
    total: vehicles.length,
    active: vehicles.filter(v => v.status === 'active').length,
    warning: vehicles.filter(v => v.status === 'warning').length,
    critical: vehicles.filter(v => v.status === 'critical').length,
    avgHealth: vehicles.length > 0 ? Math.round(vehicles.reduce((sum, v) => sum + v.health, 0) / vehicles.length) : 0,
  };

  return (
    <div className="space-y-6 relative">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Fleet Management</h1>
          <p className="text-zinc-400">Monitor and manage your entire EV fleet dynamically</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-green-500/20"
        >
          <Car className="w-4 h-4 inline mr-2" />
          Add Vehicle
        </button>
      </div>

      {/* Fleet Overview Stats */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Total Vehicles</p>
                <p className="text-4xl font-bold text-white">{fleetStats.total}</p>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Car className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Active</p>
                <p className="text-4xl font-bold text-white">{fleetStats.active}</p>
              </div>
              <div className="p-3 bg-green-500/10 rounded-xl">
                <Battery className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Needs Attention</p>
                <p className="text-4xl font-bold text-white">{fleetStats.warning + fleetStats.critical}</p>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <AlertCircle className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-zinc-500 uppercase mb-2">Avg Health</p>
                <p className="text-4xl font-bold text-white">{fleetStats.avgHealth}%</p>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <TrendingUp className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Grid */}
      {vehicles.length === 0 ? (
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-12 text-center shadow-2xl">
          <Car className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Your fleet is empty</h2>
          <p className="text-zinc-400 mb-6">Start managing your EVs by adding your first vehicle to the system.</p>
          <button 
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all font-medium inline-flex items-center gap-2"
          >
            <Car className="w-5 h-5" />
            Add First Vehicle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-6">
          {vehicles.map((vehicle) => {
            const statusConfig = getStatusConfig(vehicle.status);
            return (
              <div key={vehicle.id} className="col-span-12 lg:col-span-6 xl:col-span-4">
                <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl hover:border-zinc-700/50 transition-all group h-full flex flex-col justify-between">
                  {/* Header */}
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-white capitalize">{vehicle.name}</h3>
                          <span 
                            className={`px-2 py-0.5 rounded-lg text-xs font-semibold uppercase ${statusConfig.bg} border ${statusConfig.border}`}
                            style={{ color: statusConfig.color }}
                          >
                            {statusConfig.label}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 font-mono">ID: {vehicle.id.split('-')[0]}</p>
                      </div>
                      <button 
                        onClick={() => handleAction(`Edit ${vehicle.name}`)}
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-all"
                      >
                        <Car className="w-5 h-5 text-zinc-400 group-hover:text-white" />
                      </button>
                    </div>

                    {/* Battery Health Circle */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="relative">
                        <svg width="120" height="120" className="transform -rotate-90">
                          <circle
                            cx="60"
                            cy="60"
                            r="50"
                            stroke="#27272a"
                            strokeWidth="10"
                            fill="none"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="50"
                            stroke={getHealthColor(vehicle.health)}
                            strokeWidth="10"
                            fill="none"
                            strokeDasharray={`${(vehicle.health / 100) * 314} 314`}
                            strokeLinecap="round"
                            style={{ filter: `drop-shadow(0 0 8px ${getHealthColor(vehicle.health)}80)` }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-3xl font-bold text-white">{vehicle.health}%</span>
                          <span className="text-xs text-zinc-500 uppercase">Health</span>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-zinc-500" />
                        <span className="text-zinc-400 truncate">{vehicle.location}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-800/50">
                        <div>
                          <p className="text-xs text-zinc-500 mb-1">Mileage</p>
                          <p className="text-sm font-semibold text-white truncate">{vehicle.mileage}</p>
                        </div>
                        <div>
                          <p className="text-xs text-zinc-500 mb-1">Last Charge</p>
                          <p className="text-sm font-semibold text-white truncate">{vehicle.last_charge}</p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-zinc-800/50">
                        <p className="text-xs text-zinc-500 mb-1">Driver</p>
                        <p className="text-sm font-semibold text-white capitalize truncate">{vehicle.driver}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    type="button"
                    onClick={() => handleViewDetails(vehicle)}
                    className="w-full mt-6 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all text-sm font-medium"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Vehicle Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <h2 className="text-xl font-bold text-white">Add New Vehicle</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="text-zinc-400 hover:text-white transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddVehicle} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Vehicle Make/Model</label>
                <input 
                  type="text" required
                  placeholder="e.g. Tesla Model 3 Long Range"
                  value={newVehicle.name}
                  onChange={e => setNewVehicle({...newVehicle, name: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Current Location / Hub</label>
                <input 
                  type="text" required
                  placeholder="e.g. Los Angeles, CA"
                  value={newVehicle.location}
                  onChange={e => setNewVehicle({...newVehicle, location: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Starting Mileage</label>
                  <input 
                    type="text" required
                    placeholder="e.g. 15,000 km"
                    value={newVehicle.mileage}
                    onChange={e => setNewVehicle({...newVehicle, mileage: e.target.value})}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Assigned Driver</label>
                  <input 
                    type="text" required
                    placeholder="e.g. Jane Smith"
                    value={newVehicle.driver}
                    onChange={e => setNewVehicle({...newVehicle, driver: e.target.value})}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-lg font-medium text-white bg-zinc-800 hover:bg-zinc-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-lg font-medium text-white bg-gradient-to-r from-green-500 to-blue-500 hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDetails && selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedVehicle.name}</h2>
                <p className="text-sm text-zinc-400">Detailed vehicle overview</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowDetails(false)}
                className="text-zinc-400 hover:text-white transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Location</p>
                  <p className="text-white font-semibold">{selectedVehicle.location}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Driver</p>
                  <p className="text-white font-semibold capitalize">{selectedVehicle.driver}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Health</p>
                  <p className="text-3xl font-bold text-white">{selectedVehicle.health}%</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Mileage</p>
                  <p className="text-2xl font-bold text-white">{selectedVehicle.mileage}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
                  <p className="text-xs text-zinc-500 uppercase mb-2">Last Charge</p>
                  <p className="text-2xl font-bold text-white">{selectedVehicle.last_charge}</p>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                <p className="text-xs text-zinc-500 uppercase mb-2">Status</p>
                <p className="text-white uppercase font-semibold">{selectedVehicle.status}</p>
              </div>
              <div className="flex justify-end">
                <button 
                  type="button"
                  onClick={() => setShowDetails(false)}
                  className="px-5 py-2.5 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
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
