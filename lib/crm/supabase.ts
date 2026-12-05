import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import { getSupabaseConfig } from "@/lib/crm/env"

let cached: SupabaseClient | null = null

export function getServiceClient() {
  if (cached) return cached
  const { url, serviceRoleKey } = getSupabaseConfig()
  cached = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
  return cached
}

export function resetServiceClient() {
  cached = null
}
