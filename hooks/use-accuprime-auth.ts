"use client"

import { useCallback, useSyncExternalStore } from "react"
import { clearSession, getStoredToken, getStoredUserId } from "@/lib/auth/session"

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {}
  window.addEventListener("accuprime-auth", onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener("accuprime-auth", onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function snapshot() {
  return JSON.stringify({ t: getStoredToken(), u: getStoredUserId() })
}

const serverSnap = '{"t":null,"u":null}'

export function useAccuprimeAuth() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => serverSnap)
  const { t: token, u: userId } = JSON.parse(raw) as { t: string | null; u: string | null }
  const logout = useCallback(() => {
    clearSession()
  }, [])
  return { token, userId, isLoggedIn: Boolean(token), logout }
}
