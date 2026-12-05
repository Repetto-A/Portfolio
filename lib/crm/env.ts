export class CrmConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "CrmConfigError"
  }
}

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim()
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  if (!url || !serviceRoleKey) {
    throw new CrmConfigError("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.")
  }
  return { url, serviceRoleKey }
}

export function isSupabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim())
}

export function getAdminPassword() {
  const password = process.env.CRM_ADMIN_PASSWORD
  if (!password || password.length < 8) {
    throw new CrmConfigError("Falta CRM_ADMIN_PASSWORD (mínimo 8 caracteres).")
  }
  return password
}

export function isAdminConfigured() {
  return Boolean(process.env.CRM_ADMIN_PASSWORD && process.env.CRM_ADMIN_PASSWORD.length >= 8)
}

export function getSessionSecret() {
  return process.env.CRM_SESSION_SECRET?.trim() || getAdminPassword()
}

export function getIpSalt() {
  return process.env.CRM_IP_SALT?.trim() || process.env.CRM_SESSION_SECRET?.trim() || "crm-ip-salt"
}

export function getNotionConfig() {
  const token = process.env.NOTION_TOKEN?.trim()
  if (!token) {
    throw new CrmConfigError("Falta NOTION_TOKEN.")
  }
  return {
    token,
    defaultDatabaseId: process.env.NOTION_DATABASE_ID?.trim() || null,
  }
}

export function isNotionConfigured() {
  return Boolean(process.env.NOTION_TOKEN?.trim())
}
