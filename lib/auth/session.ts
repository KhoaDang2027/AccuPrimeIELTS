const TOKEN_KEYS = ["accessToken", "token", "authToken"] as const
const USER_ID_KEYS = ["userId", "uid"] as const

type JwtPayload = {
  sub?: string
  userId?: string
  id?: string
}

function parseJwtPayload(token: string): JwtPayload | null {
  const parts = token.split(".")
  if (parts.length < 2) return null

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    const json = atob(base64)
    return JSON.parse(json) as JwtPayload
  } catch {
    return null
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null
  for (const key of TOKEN_KEYS) {
    const value = localStorage.getItem(key)
    if (value) return value
  }
  return null
}

export function getStoredUserId(): string | null {
  if (typeof window === "undefined") return null

  for (const key of USER_ID_KEYS) {
    const value = localStorage.getItem(key)
    if (value) return value
  }

  const token = getStoredToken()
  if (!token) return null

  const payload = parseJwtPayload(token)
  return payload?.userId ?? payload?.id ?? payload?.sub ?? null
}

function notifyAuthListeners() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event("accuprime-auth"))
}

export function setSession(params: { token: string; userId?: string | null }) {
  if (typeof window === "undefined") return
  localStorage.setItem("accessToken", params.token)
  localStorage.setItem("token", params.token)
  if (params.userId) {
    localStorage.setItem("userId", params.userId)
  }
  notifyAuthListeners()
}

export function clearSession() {
  if (typeof window === "undefined") return
  for (const key of TOKEN_KEYS) {
    localStorage.removeItem(key)
  }
  for (const key of USER_ID_KEYS) {
    localStorage.removeItem(key)
  }
  notifyAuthListeners()
}
