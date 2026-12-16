import { renderHook, act } from '@testing-library/react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { AuthProvider } from '../contexts/AuthContext'
import useAuth from '../hooks/useAuth'
import * as authApi from '../api/auth'

vi.mock('../api/auth', () => ({
  loginUser: vi.fn(),
  fetchMe: vi.fn(),
  refreshToken: vi.fn(),
}))

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('throws an error when used outside AuthProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useAuth())).toThrow('useAuth must be used within an AuthProvider')
    spy.mockRestore()
  })

  it('logs in user, persists tokens and profile, and clears state on logout', async () => {
    authApi.loginUser.mockResolvedValue({
      ok: true,
      json: async () => ({ access: 'access-123', refresh: 'refresh-456' }),
    })
    authApi.fetchMe.mockResolvedValue({
      ok: true,
      json: async () => ({ id: 5, username: 'sam', role: 'host' }),
    })

    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(result.current.user).toBeNull()

    await act(async () => {
      await result.current.login('sam', 'secret123')
    })

    expect(result.current.user).toEqual({ id: 5, username: 'sam', role: 'host' })
    expect(localStorage.getItem('earthbnb_access')).toBe('access-123')

    act(() => {
      result.current.logout()
    })

    expect(result.current.user).toBeNull()
    expect(localStorage.getItem('earthbnb_access')).toBeNull()
  })
})