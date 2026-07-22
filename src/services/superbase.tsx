import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vdqlxxnfescosioroiwe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkcWx4eG5mZXNjb3Npb3JvaXdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIzNTgzOTcsImV4cCI6MjA4NzkzNDM5N30.BQ6saqqtwVilhcAN92AVW0GowH7nLSf_KhACcWQoZeg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    // Storage is managed explicitly via tokenStorage.ts
    // AuthContext saves/loads/clears tokens on the right events
    persistSession: false,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
