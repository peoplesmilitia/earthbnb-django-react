import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h1 className="text-3xl font-bold text-error mb-2">Unauthorized</h1>
        <p className="text-base-content/70 max-w-md">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  return children
}

export default ProtectedRoute