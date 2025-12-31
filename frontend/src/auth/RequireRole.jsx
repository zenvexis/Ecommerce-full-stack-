import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function RequireRole({ role, children }) {
  const { user } = useAuth()
  const location = useLocation()

  const hasRole = user?.roles?.includes(role)

  if (!hasRole) {
    return <Navigate to="/" state={{ from: location }} replace />
  }

  return children
}





