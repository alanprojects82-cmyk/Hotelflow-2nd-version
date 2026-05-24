import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vmksccfehctlqofjqtxm.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZta3NjY2ZlaGN0bHFvZmpxdHhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2Mzc1NTQsImV4cCI6MjA5NTIxMzU1NH0.2D9KknINW_AUdG96OFiPyOJoCUFlslVwoWhQInQxZ0c";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);