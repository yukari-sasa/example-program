import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://jbeiegygvaccmhmcbmhh.supabaseD.co', // ← SupabaseのURL
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpiZWllZ3lndmFjY21obWNibWhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg1Nzk5NTUsImV4cCI6MjA3NDE1NTk1NX0.vOUfDdf7WcGPEKUsTIT7h5BRhVNDTXUsdLbXKPkdTpY'             // ← Anon Key
)

export default supabase