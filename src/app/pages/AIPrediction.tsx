import { useState } from 'react';
import { Brain, Activity, Save, Loader2, RefreshCcw, TrendingDown } from 'lucide-react';
import { toast } from 'sonner';
import { predictDegradation, PredictionParams } from '../../lib/ml_model';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export function AIPrediction() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);

  const [formData, setFormData] = useState<PredictionParams>({
    soc: 54,
    voltage: 3.85,
    current: 55,
    batteryTemp: 30,
    ambientTemp: 25,
    chargingDuration: 70,
    efficiency: 98,
    chargingCycles: 550,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handlePredict = () => {
    setLoading(true);
    // Simulate AI thinking delay for UX
    setTimeout(() => {
      const result = predictDegradation(formData);
      setPrediction(result);
      setLoading(false);
      toast.success('Machine Learning model evaluation complete!');
    }, 800);
  };

  const handleSave = async () => {
    if (prediction === null || !user) return;
    
    setSaving(true);
    try {
      const { error } = await supabase.from('predictions').insert({
        user_id: user.id,
        soc: formData.soc,
        voltage: formData.voltage,
        current: formData.current,
        battery_temp: formData.batteryTemp,
        ambient_temp: formData.ambientTemp,
        charging_duration: formData.chargingDuration,
        efficiency: formData.efficiency,
        charging_cycles: formData.chargingCycles,
        predicted_degradation: prediction
      });

      if (error) throw error;
      toast.success('Prediction successfully logged in database!');
    } catch (err: any) {
      toast.error(`Error saving prediction: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const getGaugeColor = (value: number) => {
    if (value < 5) return '#10b981'; // Green
    if (value < 10) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-500" />
            AI Degradation Forecast
          </h1>
          <p className="text-zinc-400">Use the trained Machine Learning Model to predict exact battery degradation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* ML Input Form */}
        <div className="md:col-span-8 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Model Parameters
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">State of Charge (SOC %)</label>
              <input 
                type="number" name="soc" value={formData.soc} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Voltage (V)</label>
              <input 
                type="number" name="voltage" value={formData.voltage} onChange={handleChange} step="0.1"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Current (A)</label>
              <input 
                type="number" name="current" value={formData.current} onChange={handleChange} step="0.1"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Battery Temp (°C)</label>
              <input 
                type="number" name="batteryTemp" value={formData.batteryTemp} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Ambient Temp (°C)</label>
              <input 
                type="number" name="ambientTemp" value={formData.ambientTemp} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Charging Duration (min)</label>
              <input 
                type="number" name="chargingDuration" value={formData.chargingDuration} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Efficiency (%)</label>
              <input 
                type="number" name="efficiency" value={formData.efficiency} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Charging Cycles</label>
              <input 
                type="number" name="chargingCycles" value={formData.chargingCycles} onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handlePredict}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCcw className="w-5 h-5" />}
              {loading ? 'Analyzing Data...' : 'Run Prediction'}
            </button>
          </div>
        </div>

        {/* Prediction Results Gauge */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl h-full flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background design */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-bl-full blur-2xl pointer-events-none" />
            
            <h3 className="text-xl font-bold text-white mb-8 self-start w-full text-center">Inference Result</h3>

            {prediction !== null ? (
              <div className="flex flex-col items-center">
                {/* SVG Gauge */}
                <div className="relative mb-6">
                  <svg width="180" height="180" className="transform -rotate-90">
                    <circle cx="90" cy="90" r="80" stroke="#27272a" strokeWidth="12" fill="none" />
                    <circle
                      cx="90" cy="90" r="80"
                      stroke={getGaugeColor(prediction)}
                      strokeWidth="12" fill="none"
                      strokeDasharray={`${(Math.min(prediction, 20) / 20) * 502} 502`} // Scaled to max out gauge visually at 20% degradation
                      strokeLinecap="round"
                      style={{ 
                        transition: 'stroke-dasharray 1.5s ease-out, stroke 1.5s ease-out',
                        filter: `drop-shadow(0 0 12px ${getGaugeColor(prediction)}80)` 
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white tracking-tighter">
                      {prediction.toFixed(2)}<span className="text-2xl text-zinc-400">%</span>
                    </span>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <p className="text-sm font-medium text-zinc-400 mb-1 flex items-center justify-center gap-1">
                    <TrendingDown className="w-4 h-4" />
                    Estimated Degradation Rate
                  </p>
                  <p className="text-xs text-zinc-500">Based on Linear Regression AI Model</p>
                </div>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-white font-medium transition-all disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  Save to Database
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center opacity-50 py-12">
                <Brain className="w-16 h-16 text-zinc-600 mb-4" />
                <p className="text-zinc-400 font-medium">Awaiting Data...</p>
                <p className="text-xs text-zinc-500 mt-2 max-w-[200px]">Input parameters and run prediction to view results.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
