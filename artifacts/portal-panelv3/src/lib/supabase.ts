import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://aibptakbrksycxyyypjq.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpYnB0YWticmtzeWN4eXl5cGpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0Njc3NzQsImV4cCI6MjA5NzA0Mzc3NH0.lHewjII4HgIzFU_F9go4z8AK2yfnNkT8k4CJ-oGuT0o';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
