import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kiijtgkpsttbymkzjweg.supabase.co';
const supabaseAnonKey = 'sb_publishable_F3-tWmn3V-igwSJYdGj6gg_z5a-dhrh';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Estimation = {
  id: string;
  user_id: string;
  battery_capacity: number;
  current_cycles: number;
  avg_temperature: number;
  avg_voltage: number;
  created_at: string;
  updated_at: string;
};
