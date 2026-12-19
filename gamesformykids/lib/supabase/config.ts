/**
 * Whether Supabase is configured — checked without loading the Supabase client,
 * which is ~60 KB of JavaScript that most pages never need on first paint.
 */
export const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** The browser Supabase client, loaded on first use (its own chunk). */
export async function loadSupabase() {
  const { supabase } = await import('./client');
  return supabase;
}

/**
 * Whether the browser holds a Supabase session cookie (`sb-<ref>-auth-token`,
 * possibly split into `.0`, `.1`, …). Without one there is no signed-in user,
 * so the auth state can be settled without loading the client first.
 */
export function hasSupabaseSessionCookie(): boolean {
  return typeof document !== 'undefined' && /(?:^|;\s*)sb-[^=;]+-auth-token/.test(document.cookie);
}
