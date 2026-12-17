import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import useAuth from '../hooks/useAuth'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(username, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err?.message || 'Invalid username or password.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-md mx-auto mt-8 card bg-base-100 shadow border border-base-300">
        <div className="card-body">
          <h1 className="card-title text-2xl">Sign In</h1>
          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="form-control">
              <label className="label" htmlFor="login-username">
                <span className="label-text">Username</span>
              </label>
              <input
                id="login-username"
                type="text"
                className="input input-bordered w-full"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label" htmlFor="login-password">
                <span className="label-text">Password</span>
              </label>
              <input
                id="login-password"
                type="password"
                className="input input-bordered w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed mt-2" disabled={isSubmitting}>
              {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : 'Sign In'}
            </button>
          </form>
          <p className="text-sm text-center mt-4">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="link text-green-600 hover:text-green-700">
              Register
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

export default LoginPage