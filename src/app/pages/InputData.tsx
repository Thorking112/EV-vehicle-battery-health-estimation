import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Save, Battery, Zap, Thermometer, RefreshCw, Loader2 } from 'lucide-react';

export function InputData() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    battery_capacity: 85,
    current_cycles: 0,
    avg_temperature: 25,
    avg_voltage: 380,
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchEstimation = async () => {
      const { data, error } = await supabase
        .from('estimations')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (data) {
        setFormData({
          battery_capacity: data.battery_capacity,
          current_cycles: data.current_cycles,
          avg_temperature: data.avg_temperature,
          avg_voltage: data.avg_voltage,
        });
      }
      setLoading(false);
    };

    fetchEstimation();
  }, [user, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: parseFloat(e.target.value) || 0,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setSaving(true);
    setError(null);

    // Check if record exists
    const { data: existingData } = await supabase
      .from('estimations')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    let saveError;
    if (existingData) {
      const { error: updateError } = await supabase
        .from('estimations')
        .update(formData)
        .eq('user_id', user.id);
      saveError = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('estimations')
        .insert([{ user_id: user.id, ...formData }]);
      saveError = insertError;
    }

    if (saveError) {
      setError(saveError.message);
      setSaving(false);
    } else {
      // Redirect to dashboard after saving
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[500px]">
        <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Vehicle Parameters</h1>
        <p className="text-zinc-400">Update your EV details to get accurate estimations.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-xl">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Battery Capacity */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-400">
              <Battery className="w-4 h-4" /> Total Capacity (kWh)
            </label>
            <input
              type="number"
              name="battery_capacity"
              step="0.1"
              value={formData.battery_capacity}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              required
            />
          </div>

          {/* Current Cycles */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-400">
              <RefreshCw className="w-4 h-4" /> Charge Cycles
            </label>
            <input
              type="number"
              name="current_cycles"
              value={formData.current_cycles}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              required
            />
          </div>

          {/* Avg Temperature */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-400">
              <Thermometer className="w-4 h-4" /> Avg Temperature (°C)
            </label>
            <input
              type="number"
              name="avg_temperature"
              step="0.1"
              value={formData.avg_temperature}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              required
            />
          </div>

          {/* Avg Voltage */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-zinc-400">
              <Zap className="w-4 h-4" /> Avg Voltage (V)
            </label>
            <input
              type="number"
              name="avg_voltage"
              step="0.1"
              value={formData.avg_voltage}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              required
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-zinc-800/50">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 py-3 px-6 rounded-xl text-sm font-medium text-black bg-green-500 hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-green-500 disabled:opacity-50 transition-colors"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Saving...' : 'Save Parameters'}
          </button>
        </div>
      </form>
    </div>
  );
}
