import { createContext, useCallback, useEffect, useState } from 'react'
import { fetchMe, loginUser, refreshToken } from '../api/auth'
import { setAuthCallbacks } from '../api/client'

export const AuthContext = createContext(null)

const ACCESS_STORAGE_KEY = 'earthbnb_access'
const REFRESH_STORAGE_KEY = 'earthbnb_refresh'
const USER_STORAGE_KEY = 'earthbnb_user'

function formatErrorDetail(detail, fallback) {
  if (!detail) return fallback
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail.map((item) => formatErrorDetail(item, '')).filter(Boolean).join(', ') || fallback
  }
  if (typeof detail === 'object') {
    return (
      Object.entries(detail)
        .map(([key, val]) => `${key}: ${formatErrorDetail(val, '')}`)
        .filter(Boolean)
        .join('; ') || fallback
    )
  }
  return String(detail)
}

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(() => {
    const access = localStorage.getItem(ACCESS_STORAGE_KEY)
    const refresh = localStorage.getItem(REFRESH_STORAGE_KEY)
    return access || refresh ? { access, refresh } : null
  })

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY)
    if (!storedUser) return null
    try {
      return JSON.parse(storedUser)
    } catch {
      return null
    }
  })

  const logout = useCallback(() => {
    localStorage.removeItem(ACCESS_STORAGE_KEY)
    localStorage.removeItem(REFRESH_STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
    setTokens(null)
    setUser(null)
  }, [])

  const refresh = useCallback(async () => {
    const currentRefresh = localStorage.getItem(REFRESH_STORAGE_KEY)
    if (!currentRefresh) {
      logout()
      throw new Error('No refresh token available')
    }

    const response = await refreshToken({ refresh: currentRefresh })
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        logout()
      }
      throw new Error('Failed to refresh access token')
    }

    const data = await response.json()
    const newAccess = data.access
    const newRefresh = data.refresh ?? currentRefresh

    localStorage.setItem(ACCESS_STORAGE_KEY, newAccess)
    localStorage.setItem(REFRESH_STORAGE_KEY, newRefresh)
    setTokens({ access: newAccess, refresh: newRefresh })

    return newAccess
  }, [logout])

  const login = useCallback(async ({ username, password }) => {
    const response = await loginUser({ username, password })

    if (!response.ok) {
      let message = 'Invalid username or password'
      try {
        const errorData = await response.json()
        message = formatErrorDetail(errorData.detail ?? errorData, message)
      } catch {
        // Non-JSON error response (e.g., 502 HTML page); keep fallback message
      }
      throw new Error(message)
    }

    const data = await response.json()

    const nextTokens = {
      access: data.access,
      refresh: data.refresh,
    }

    localStorage.setItem(ACCESS_STORAGE_KEY, nextTokens.access)
    localStorage.setItem(REFRESH_STORAGE_KEY, nextTokens.refresh)
    setTokens(nextTokens)

    const meResponse = await fetchMe()
    if (!meResponse.ok) {
      logout()
      throw new Error('Failed to fetch user profile')
    }

    const meData = await meResponse.json()
    const userInfo = {
      id: meData.id,
      username: meData.username,
      role: meData.role,
    }

    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userInfo))
    setUser(userInfo)

    return userInfo
  }, [logout])

  useEffect(() => {
    setAuthCallbacks({
      onTokenRefresh: refresh,
      onLogout: logout,
    })
  }, [refresh, logout])

  useEffect(() => {
    const access = localStorage.getItem(ACCESS_STORAGE_KEY)
    if (!access) return

    let isActive = true

    async function hydrateUser() {
      const response = await fetchMe()
      if (!isActive || !response.ok) return

      const meData = await response.json()
      const userInfo = {
        id: meData.id,
        username: meData.username,
        role: meData.role,
      }

      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userInfo))
      setUser(userInfo)
    }

    hydrateUser().catch(() => {})

    return () => {
      isActive = false
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, tokens, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}