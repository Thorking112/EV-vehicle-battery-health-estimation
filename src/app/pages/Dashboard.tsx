import { useEffect, useState } from 'react';
import { BatteryHealthHero } from '../components/BatteryHealthHero';
import { KPICard } from '../components/KPICard';
import { DegradationChart } from '../components/DegradationChart';
import { AIPrediction } from '../components/AIPrediction';
import { RiskStatus } from '../components/RiskStatus';
import { Zap, Thermometer, RefreshCw, Navigation, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Estimation } from '../../lib/supabase';
import { useNavigate } from 'react-router';

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [estimation, setEstimation] = useState<Estimation | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const { data, error } = await supabase
        .from('estimations')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (error && error.code === 'PGRST116') {
        // No row found, let's navigate to input page
        navigate('/input');
        return;
      }
      
      if (data) {
        setEstimation(data);
      }
      setLoading(false);
    };

    fetchData();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[600px]">
        <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
      </div>
    );
  }

  // Calculate dynamic estimations based on user data, or fallback to defaults
  const cycles = estimation?.current_cycles ?? 847;
  const temp = estimation?.avg_temperature ?? 32.4;
  const voltage = estimation?.avg_voltage ?? 385.6;
  const capacity = estimation?.battery_capacity ?? 85;

  // Estimated health decreases by 0.02% per cycle
  const calcHealth = Math.max(0, 100 - (cycles * 0.02));
  const healthFormat = Math.round(calcHealth);

  // Range in km: capacity * health_factor * avg efficiency (e.g., 6.5 km/kWh)
  const calcRange = (capacity * (calcHealth / 100)) * 6.5;
  const rangeFormat = Math.round(calcRange);

  return (
    <div className="space-y-6">
      {/* Hero Section - Battery Health Indicator */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <BatteryHealthHero health={healthFormat} />
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <KPICard
            title="Battery Voltage"
            value={voltage}
            unit="V"
            icon={Zap}
            color="#10b981"
            trend={{ value: 0.1, positive: true }}
          />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <KPICard
            title="Temperature"
            value={temp}
            unit="°C"
            icon={Thermometer}
            color="#3b82f6"
            trend={{ value: 0.5, positive: false }}
          />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <KPICard
            title="Charge Cycles"
            value={cycles}
            unit="cycles"
            icon={RefreshCw}
            color="#f59e0b"
            trend={{ value: 0, positive: true }}
          />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <KPICard
            title="Remaining Range"
            value={rangeFormat}
            unit="km"
            icon={Navigation}
            color="#8b5cf6"
            trend={{ value: 2.1, positive: true }}
          />
        </div>
      </div>

      {/* AI Prediction and Risk Status */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6">
          <AIPrediction />
        </div>
        <div className="col-span-12 lg:col-span-6">
          <RiskStatus />
        </div>
      </div>

      {/* Full Width Degradation Chart */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <DegradationChart />
        </div>
      </div>
    </div>
  );
}
