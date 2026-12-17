import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import RegisterPage from '../pages/RegisterPage'
import { registerUser } from '../api/auth'

const mockNavigate = vi.fn()

vi.mock('../api/auth', () => ({
  registerUser: vi.fn(),
}))
vi.mock('../components/layout/MainLayout', () => ({
  default: ({ children }) => <div>{children}</div>,
}))
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('submits registration form and navigates to login', async () => {
    registerUser.mockResolvedValueOnce({ ok: true })

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'bob' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'bob@example.com' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'pass1234' } })
    fireEvent.change(screen.getByLabelText('Account Role'), { target: { value: 'host' } })
    fireEvent.click(screen.getByRole('button', { name: 'Register' }))

    await waitFor(() => {
      expect(registerUser).toHaveBeenCalledWith('bob', 'bob@example.com', 'pass1234', 'host')
      expect(mockNavigate).toHaveBeenCalledWith('/login')
    })
  })

  it('shows server error message when registration fails', async () => {
    registerUser.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ username: ['Already taken.'] }),
    })

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'bob' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'bob@example.com' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'pass1234' } })
    fireEvent.click(screen.getByRole('button', { name: 'Register' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Already taken.')
  })
})