-- Copy and execute this in your Supabase SQL Editor

-- 1. Create a table for Estimations
CREATE TABLE IF NOT EXISTS public.estimations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  battery_capacity numeric NOT NULL DEFAULT 85,
  current_cycles integer NOT NULL DEFAULT 0,
  avg_temperature numeric NOT NULL DEFAULT 25,
  avg_voltage numeric NOT NULL DEFAULT 380,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL,
  UNIQUE(user_id) -- Only one estimation record per user for the dashboard
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.estimations ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies
-- Users can read only their own estimations
DROP POLICY IF EXISTS "Users can view own estimations" ON public.estimations;
CREATE POLICY "Users can view own estimations" ON public.estimations
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own estimations
DROP POLICY IF EXISTS "Users can insert own estimations" ON public.estimations;
CREATE POLICY "Users can insert own estimations" ON public.estimations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update their own estimations
DROP POLICY IF EXISTS "Users can update own estimations" ON public.estimations;
CREATE POLICY "Users can update own estimations" ON public.estimations
  FOR UPDATE USING (auth.uid() = user_id);

-- Create a function to automatically set the `updated_at` column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_estimations_modtime ON public.estimations;
CREATE TRIGGER update_estimations_modtime
BEFORE UPDATE ON public.estimations
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- ==============================================================================
-- 4. Create table for ML Predictions (Battery Degradation Forecasts)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.predictions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- ML Model Inputs
  soc numeric NOT NULL,
  voltage numeric NOT NULL,
  current numeric NOT NULL,
  battery_temp numeric NOT NULL,
  ambient_temp numeric NOT NULL,
  charging_duration numeric NOT NULL,
  efficiency numeric NOT NULL,
  charging_cycles integer NOT NULL,
  
  -- ML Model Output
  predicted_degradation numeric NOT NULL,
  
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Enable RLS for predictions
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Users can view their own prediction history
DROP POLICY IF EXISTS "Users can view own predictions" ON public.predictions;
CREATE POLICY "Users can view own predictions" ON public.predictions
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert new predictions
DROP POLICY IF EXISTS "Users can insert own predictions" ON public.predictions;
CREATE POLICY "Users can insert own predictions" ON public.predictions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ==============================================================================
-- 5. Create table for Fleet Vehicles
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.vehicles (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  
  name text NOT NULL,
  location text NOT NULL,
  health numeric NOT NULL,
  status text NOT NULL,
  mileage text NOT NULL,
  last_charge text NOT NULL,
  driver text NOT NULL,
  
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Enable RLS for vehicles
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;

-- Users can view their own vehicles
DROP POLICY IF EXISTS "Users can view own vehicles" ON public.vehicles;
CREATE POLICY "Users can view own vehicles" ON public.vehicles
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own vehicles
DROP POLICY IF EXISTS "Users can insert own vehicles" ON public.vehicles;
CREATE POLICY "Users can insert own vehicles" ON public.vehicles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can delete their own vehicles
DROP POLICY IF EXISTS "Users can delete own vehicles" ON public.vehicles;
CREATE POLICY "Users can delete own vehicles" ON public.vehicles
  FOR DELETE USING (auth.uid() = user_id);

