// Versioned localStorage/sessionStorage abstraction — never call storage APIs directly in components

export const STORAGE_VERSION = "1.0.0"
const VERSION_KEY = "omnimind-storage-version"

function checkVersion(key: string): boolean {
  if (typeof window === "undefined") return false
  try {
    const storedVersion = localStorage.getItem(VERSION_KEY)
    if (storedVersion !== STORAGE_VERSION) {
      localStorage.removeItem(key)
      localStorage.setItem(VERSION_KEY, STORAGE_VERSION)
      return false
    }
    return true
  } catch {
    return false
  }
}

export function storageGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null
  try {
    checkVersion(key)
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function storageSet<T>(key: string, value: T): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(VERSION_KEY, STORAGE_VERSION)
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function storageRemove(key: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(key)
  } catch {}
}

export function sessionGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null
  try {
    const raw = sessionStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function sessionSet<T>(key: string, value: T): void {
  if (typeof window === "undefined") return
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {}
}
