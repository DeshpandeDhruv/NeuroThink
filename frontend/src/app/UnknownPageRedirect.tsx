import { Navigate } from 'react-router'

export default function UnknownPageRedirect() {
  return <Navigate to="/" replace />
}
