import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { NavLink, useNavigate } from 'react-router'

export function Header() {
  const { count } = useCart()
  // tambah role untuk dapatkan role pengguna
  const { user, logout, role } = useAuth() 
  const navigate = useNavigate()
  

  async function handleLogout() {
    // Padam recently viewed user ini SEBELUM logout
    if (user) {
      localStorage.removeItem(`ce-recent-${user.uid}`)
    }
    await logout()
    navigate('/')
  }

  return (
    <header>
      <h1>CampusEats</h1>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        {/* TODO 2: tunjuk link dashboard/admin/become-vendor ikut role */}
        {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {role === 'student' && <NavLink to="/become-vendor">Become Vendor</NavLink>}
      </nav>
    </header>
  )
}