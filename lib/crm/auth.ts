import { getAdminPassword, getIpSalt, getSessionSecret, isAdminConfigured } from "@/lib/crm/env"

export const CRM_SESSION_COOKIE = "crm_session"
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7

function toHex(bytes: ArrayBuffer | Uint8Array) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  return Array.from(view)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
}

export function timingSafeEqual(a: string, b: string) {
  const encoder = new TextEncoder()
  const left = encoder.encode(a)
  const right = encoder.encode(b)
  const length = Math.max(left.length, right.length, 1)
  let mismatch = left.length === right.length ? 0 : 1
  for (let i = 0; i < length; i++) {
    mismatch |= (left[i % left.length] ?? 0) ^ (right[i % right.length] ?? 0)
  }
  return mismatch === 0
}

async function hmacHex(secret: string, message: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message))
  return toHex(signature)
}

export async function hashIp(ip: string) {
  const encoder = new TextEncoder()
  const payload = `${getIpSalt()}:${ip}`
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(payload))
  return toHex(digest)
}

export async function createSessionToken(now = Date.now()) {
  const exp = now + SESSION_TTL_MS
  const payload = `v1.${exp}`
  const signature = await hmacHex(getSessionSecret(), payload)
  return `${payload}.${signature}`
}

export async function isValidSessionToken(token: string | undefined | null, now = Date.now()) {
  if (!token || !isAdminConfigured()) return false
  const parts = token.split(".")
  if (parts.length !== 3 || parts[0] !== "v1") return false
  const exp = Number(parts[1])
  if (!Number.isFinite(exp) || exp < now) return false
  const payload = `v1.${parts[1]}`
  let expected: string
  try {
    expected = await hmacHex(getSessionSecret(), payload)
  } catch {
    return false
  }
  return timingSafeEqual(parts[2], expected)
}

export async function verifyAdminPassword(password: string) {
  if (!isAdminConfigured()) return false
  return timingSafeEqual(password, getAdminPassword())
}

export function sessionCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  }
}
