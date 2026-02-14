import { createApiClient } from './apiClientFactory'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://localhost:7199'
const AUTH_STORAGE_KEY = 'caringyou_auth_session'
const LEGACY_AUTH_STORAGE_KEY = 'careday_auth_session'

function getTokenFromStorage(): string | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY) ?? localStorage.getItem(LEGACY_AUTH_STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    const parsed = JSON.parse(raw) as { accessToken?: string }
    return parsed.accessToken ?? null
  } catch {
    return null
  }
}

export const apiClient = createApiClient({
  baseURL: API_BASE_URL,
  getAccessToken: getTokenFromStorage,
})

export { API_BASE_URL, AUTH_STORAGE_KEY }

