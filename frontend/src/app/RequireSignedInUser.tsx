import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/features/auth/authContext'

export default function RequireSignedInUser() {
  const { currentUser } = useAuth()
  return currentUser ? <Outlet /> : <Navigate to="/" replace />
}
