import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import { registerUser } from '../api/auth'

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'guest',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const res = await registerUser(form.username, form.email, form.password, form.role)
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(Object.values(data).flat().join(' ') || 'Registration failed.')
      }
      navigate('/login')
    } catch (err) {
      setError(err?.message || 'Registration failed. Please check your details.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-md mx-auto mt-8 card bg-base-100 shadow border border-base-300">
        <div className="card-body">
          <h1 className="card-title text-2xl">Create an Account</h1>
          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="form-control">
              <label className="label" htmlFor="register-username">
                <span className="label-text">Username</span>
              </label>
              <input
                id="register-username"
                name="username"
                type="text"
                className="input input-bordered w-full"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <label className="label" htmlFor="register-email">
                <span className="label-text">Email</span>
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                className="input input-bordered w-full"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <label className="label" htmlFor="register-password">
                <span className="label-text">Password</span>
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                className="input input-bordered w-full"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <label className="label" htmlFor="register-role">
                <span className="label-text">Account Role</span>
              </label>
              <select
                id="register-role"
                name="role"
                className="select select-bordered w-full"
                value={form.role}
                onChange={handleChange}
              >
                <option value="guest">Guest</option>
                <option value="host">Host</option>
              </select>
            </div>
            <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed mt-2" disabled={isSubmitting}>
              {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : 'Register'}
            </button>
          </form>
          <p className="text-sm text-center mt-4">
            Already have an account?{' '}
            <Link to="/login" className="link text-green-600 hover:text-green-700">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

export default RegisterPage