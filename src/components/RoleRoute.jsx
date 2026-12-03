import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { Loading } from './Status.jsx'

function RoleRoute({ roles }) {
  const { user, role, loading } = useAuth()
  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace />

    // TODO 1: kalau role tak dibenarkan, tunjuk mesej
  if (!roles.includes(role)) {
    return <p>This page is for {roles.join(' or ')} accounts. (Role awak sekarang: {role || 'TIADA'})</p>
  }
  return <Outlet />
}

export default RoleRoute