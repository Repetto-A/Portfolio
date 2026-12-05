import type { SupabaseClient } from "@supabase/supabase-js"

const WINDOW_MS = 15 * 60 * 1000
const MAX_HITS = 8

export async function hitCaptureRateLimit(client: SupabaseClient, ipHash: string) {
  const now = Date.now()
  const { data, error } = await client
    .from("capture_rate_limits")
    .select("ip_hash, window_started_at, hit_count")
    .eq("ip_hash", ipHash)
    .maybeSingle()

  if (error) {
    throw error
  }

  if (!data) {
    const { error: insertError } = await client.from("capture_rate_limits").insert({
      ip_hash: ipHash,
      window_started_at: new Date(now).toISOString(),
      hit_count: 1,
    })
    if (insertError && insertError.code !== "23505") {
      throw insertError
    }
    return { allowed: true, remaining: MAX_HITS - 1 }
  }

  const windowStart = new Date(data.window_started_at).getTime()
  const expired = now - windowStart > WINDOW_MS
  const nextCount = expired ? 1 : data.hit_count + 1

  if (!expired && data.hit_count >= MAX_HITS) {
    const retryAfter = Math.ceil((WINDOW_MS - (now - windowStart)) / 1000)
    return { allowed: false, remaining: 0, retryAfter }
  }

  const { error: updateError } = await client
    .from("capture_rate_limits")
    .update({
      window_started_at: new Date(expired ? now : windowStart).toISOString(),
      hit_count: nextCount,
    })
    .eq("ip_hash", ipHash)

  if (updateError) throw updateError
  return { allowed: true, remaining: Math.max(0, MAX_HITS - nextCount) }
}
