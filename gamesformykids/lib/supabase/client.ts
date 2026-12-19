import { createBrowserClient } from '@supabase/ssr'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

import { isSupabaseConfigured } from './config'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Kept here for existing importers; code on the shared path imports it from ./config
// so it doesn't pull in the client.
export { isSupabaseConfigured }

// Use createBrowserClient (SSR-safe, stores session in cookies) when configured,
// otherwise fall back to a dummy client so imports don't break
export const supabase: SupabaseClient = isSupabaseConfigured
  ? createBrowserClient(supabaseUrl!, supabaseAnonKey!)
  : createClient('https://placeholder.supabase.co', 'placeholder-key')

