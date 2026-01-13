import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config(); // Load .env
dotenv.config({ path: '.env.local' }); // Also try loading .env.local (overrides if found)

const supabaseUrl = process.env.SUPABASE_URL || 'https://jbvsnpcqgigzearatxuw.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'sb_publishable_fAi-T8eWets-mHA9hnN53g_Ypb07CMK';

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    console.warn('⚠️ Supabase credentials not found in .env. Using mock mode or limited functionality.');
}

const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Admin client with service role key for privileged operations (bypassing RLS)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
