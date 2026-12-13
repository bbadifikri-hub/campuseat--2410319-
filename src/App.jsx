import { BrowserRouter, Routes, Route } from 'react-router'
import { CartProvider } from './context/CartProvider.jsx'
import { Layout } from './components/Layout.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import {lazy} from 'react'

//Muat turun bila route ini bukak
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const SeedPage = lazy(() => import('./pages/SeedPage.jsx'))

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
                {/* TODO B2: pindah ke sini */}
                <Route path="become-vendor" element={<BecomeVendorPage />} />
              </Route>

              {/* TODO B1: role-based routes */}
              <Route element={<RoleRoute roles={['vendor']} />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>
              <Route element={<RoleRoute roles={['admin']} />}>
                <Route path="admin" element={<AdminPage />} />
              </Route>
              {import.meta.env.DEV && (
                <Route element={<RoleRoute roles={['admin']} />}>
                  <Route path="seed" element={<SeedPage />} />
                </Route>
              )}

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}