import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Resolves a server-side Supabase client from environment variables
 * injected by the Vercel Supabase integration (`SahilSinha.x01`).
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  const url =
    process.env.SUPABASE_URL ??
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    "";

  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.SUPABASE_SECRET_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    "";

  if (!url.trim() || !key.trim()) {
    return null;
  }

  return createClient(url.trim(), key.trim(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
