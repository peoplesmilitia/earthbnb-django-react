import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

function Navbar() {
  const { user, logout } = useAuth()
  const hostId = user?.host?.id ?? user?.host_id ?? user?.id

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold text-green-600">
          EarthBnB
        </Link>
      </div>
      <div className="flex-none">
        {/* TODO: If user is authenticated, show a dropdown with:
- The user's username initial as an avatar button
- The username as a menu title
- A "My Host Profile" link (to /hosts/:id) visible only when user.role === 'host'
- A "Sign out" button that calls logout()
            If user is not authenticated, show a "Sign In" link button to /login. */}
        {user ? (
          <div className="dropdown dropdown-end">
            <button
              type="button"
              aria-label="User menu"
              className="btn btn-ghost btn-circle avatar placeholder"
            >
              <div className="bg-neutral text-neutral-content w-10 rounded-full">
                <span className="text-sm font-semibold uppercase">
                  {user.username?.charAt(0) || 'U'}
                </span>
              </div>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow border border-base-300"
            >
              <li className="menu-title">
                <span>{user.username}</span>
              </li>
              {user.role === 'host' && hostId && (
                <li>
                  <Link to={`/hosts/${hostId}`}>My Host Profile</Link>
                </li>
              )}
              <li>
                <button type="button" onClick={() => logout()}>
                  Sign out
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-success btn-sm text-white">
            Sign In
          </Link>
        )}
      </div>
    </div>
  )
}

export default Navbar