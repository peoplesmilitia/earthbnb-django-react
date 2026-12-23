import { Link, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

function Navbar() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `text-sm font-medium transition-colors ${
      pathname === path ? 'text-green-600' : 'text-base-content/70 hover:text-base-content'
    }`

  return (
    <header className="sticky top-0 z-50 bg-base-100/95 backdrop-blur border-b border-base-200">
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-green-600">
          EarthBnB
        </Link>

        <nav className="flex items-center gap-6">
          {user && (
            <div className="hidden sm:flex items-center gap-6">
              <Link to="/my-bookings" className={linkClass('/my-bookings')}>
                My Bookings
              </Link>
              <Link to="/favorites" className={linkClass('/favorites')}>
                Favorites
              </Link>
              {user.role === 'host' && (
                <Link
                  to={`/hosts/${user.id}`}
                  className={linkClass(`/hosts/${user.id}`)}
                >
                  Host Profile
                </Link>
              )}
            </div>
          )}

          {user ? (
            <div className="dropdown dropdown-end">
              <button
                type="button"
                aria-label="User menu"
                className="btn btn-ghost btn-circle btn-sm w-9 h-9 min-h-0 p-0 rounded-full"
              >
                <div className="bg-green-600 text-white w-9 h-9 rounded-full flex items-center justify-center">
                  <span className="text-xs font-semibold uppercase leading-none">
                    {user.username?.charAt(0) || 'U'}
                  </span>
                </div>
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-base-200"
              >
                <li className="menu-title px-3 py-1.5 text-xs font-semibold text-base-content/60">
                  {user.username}
                </li>
                <li className="sm:hidden">
                  <Link to="/my-bookings">My Bookings</Link>
                </li>
                <li className="sm:hidden">
                  <Link to="/favorites">Favorites</Link>
                </li>
                {user.role === 'host' && (
                  <li className="sm:hidden">
                    <Link to={`/hosts/${user.id}`}>Host Profile</Link>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="text-error hover:bg-error/10"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn btn-sm h-9 px-5 bg-green-600 hover:bg-green-700 text-white border-none rounded-lg font-medium"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar