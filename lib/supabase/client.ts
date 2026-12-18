import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client for optional Stage 3 data layer.
 * NOTE: MVP demo RLS should be loose for prototyping only —
 * 不可直接用於生產環境。
 */
let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "缺少 NEXT_PUBLIC_SUPABASE_URL 或 NEXT_PUBLIC_SUPABASE_ANON_KEY",
    );
  }

  if (!client) {
    client = createClient(url, anonKey);
  }

  return client;
}
