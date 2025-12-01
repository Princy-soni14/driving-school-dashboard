import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Customer = {
  id: string;
  user_id: string;
  name: string;
  address: string;
  cout: string;
  dob: string;
  ll_number: string;
  document_url: string;
  preferred_day: string;
  preferred_time: string;
  start_date: string;
  end_date: string;
  payment_amount: number;
  payment_mode: 'Cash' | 'UPI' | 'Card';
  created_at: string;
  updated_at: string;
};
