import { Navigate, Outlet, useLocation } from 'react-router'
import { Spinner } from '@/components/Spinner'
import { useAuth } from './useAuth'

export function RequireAuth() {
  const { isLoading, isSignedIn } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner className="size-8 text-delft-blue" />
      </div>
    )
  }

  if (!isSignedIn) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return <Outlet />
}
