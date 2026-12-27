export const ADMIN_ROLES = {
  ADMIN: 'Admin',
  SUPER_ADMIN: 'SuperAdmin',
} as const

export type AdminRole = (typeof ADMIN_ROLES)[keyof typeof ADMIN_ROLES]

export interface AuthIdentity {
  adminId: number | null
  email: string | null
  role: string | null
}

const ROLE_CLAIM_KEYS = [
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role',
  'role',
  'roles',
] as const

const NAME_ID_CLAIM_KEYS = [
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
  'nameid',
  'sub',
] as const

const EMAIL_CLAIM_KEYS = [
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
  'email',
] as const

export function normalizeAdminRole(role?: string | null): string {
  return (role ?? '').trim().toLowerCase().replace(/[\s_-]+/g, '')
}

export function isSuperAdminRole(role?: string | null): boolean {
  return normalizeAdminRole(role) === 'superadmin'
}

function decodeBase64Url(segment: string): string | null {
  try {
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      '='
    )
    if (typeof atob === 'function') {
      const binary = atob(padded)
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
      return new TextDecoder().decode(bytes)
    }
    return null
  } catch {
    return null
  }
}

export function decodeJwtPayload(
  token?: string | null
): Record<string, unknown> | null {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length < 2) return null
  const json = decodeBase64Url(parts[1])
  if (!json) return null
  try {
    const parsed: unknown = JSON.parse(json)
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, unknown>)
      : null
  } catch {
    return null
  }
}

function extractStringClaim(
  payload: Record<string, unknown>,
  keys: readonly string[]
): string | null {
  for (const key of keys) {
    const raw = payload[key]
    if (typeof raw === 'string' && raw.trim()) {
      return raw.trim()
    }
    if (Array.isArray(raw)) {
      const stringValues = raw.filter(
        (entry): entry is string =>
          typeof entry === 'string' && entry.trim().length > 0
      )
      if (stringValues.length > 0) {
        const superRole = stringValues.find((entry) => isSuperAdminRole(entry))
        return (superRole ?? stringValues[0]).trim()
      }
    }
  }
  return null
}

export function extractTokenIdentity(token?: string | null): AuthIdentity {
  const payload = decodeJwtPayload(token)
  if (!payload) {
    return { adminId: null, email: null, role: null }
  }

  const rawId = extractStringClaim(payload, NAME_ID_CLAIM_KEYS)
  const parsedId = rawId ? Number(rawId) : NaN
  const adminId =
    Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null
  const email = extractStringClaim(payload, EMAIL_CLAIM_KEYS)
  const role = extractStringClaim(payload, ROLE_CLAIM_KEYS)

  return { adminId, email, role }
}

export function isAdminManagementEndpoint(url?: string | null): boolean {
  const path = (url ?? '').split(/[?#]/, 1)[0]
  return /(?:^|\/)api\/Admins(?:\/|$)/i.test(path)
}
