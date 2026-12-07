import { createContext, useCallback, useEffect, useState } from 'react'
import { fetchMe, loginUser, refreshToken } from '../api/auth'
import { setAuthCallbacks } from '../api/client'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(() => {
    const access = localStorage.getItem('earthbnb_access')
    const refresh = localStorage.getItem('earthbnb_refresh')
    return access || refresh ? { access, refresh } : null
  })

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('earthbnb_user')
    if (!stored) return null
    try {
      return JSON.parse(stored)
    } catch {
      return null
    }
  })

  const logout = useCallback(() => {
    localStorage.removeItem('earthbnb_access')
    localStorage.removeItem('earthbnb_refresh')
    localStorage.removeItem('earthbnb_user')
    setTokens(null)
    setUser(null)
  }, [])

  const refresh = useCallback(async () => {
    const currentRefresh = localStorage.getItem('earthbnb_refresh')
    if (!currentRefresh) {
      logout()
      throw new Error('No refresh token available')
    }

    const response = await refreshToken(currentRefresh)
    if (!response.ok) {
      logout()
      throw new Error('Failed to refresh access token')
    }

    const data = await response.json()
    const newAccess = data.access
    const newRefresh = data.refresh ?? currentRefresh

    localStorage.setItem('earthbnb_access', newAccess)
    localStorage.setItem('earthbnb_refresh', newRefresh)
    setTokens({ access: newAccess, refresh: newRefresh })

    return newAccess
  }, [logout])

  const login = useCallback(async (username, password) => {
    const response = await loginUser(username, password)
    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.detail || 'Invalid username or password')
    }

    localStorage.setItem('earthbnb_access', data.access)
    localStorage.setItem('earthbnb_refresh', data.refresh)
    setTokens({ access: data.access, refresh: data.refresh })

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

    localStorage.setItem('earthbnb_user', JSON.stringify(userInfo))
    setUser(userInfo)

    return userInfo
  }, [logout])

  useEffect(() => {
    setAuthCallbacks({ onTokenRefresh: refresh, onLogout: logout })
  }, [refresh, logout])

  useEffect(() => {
    if (!localStorage.getItem('earthbnb_access')) return

    fetchMe()
      .then((res) => (res.ok ? res.json() : null))
      .then((meData) => {
        if (!meData) return
        const userInfo = {
          id: meData.id,
          username: meData.username,
          role: meData.role,
        }
        localStorage.setItem('earthbnb_user', JSON.stringify(userInfo))
        setUser(userInfo)
      })
      .catch(() => {})
  }, [])

  return (
    <AuthContext.Provider value={{ user, tokens, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}