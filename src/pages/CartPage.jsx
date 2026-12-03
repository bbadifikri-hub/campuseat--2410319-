import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

export default function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (cart.length === 0) {
    return (
      <p className="muted" style={{ marginTop: '20px' }}>
        Your cart is empty. Pick something from a menu first.
      </p>
    )
  }

  async function handlePlaceOrder(details) {
    setError('')
    setBusy(true)
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="cart-layout"
      style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '20px',
        alignItems: 'start',
        marginTop: '20px',
      }}
    >
      {/* Bahagian Kiri: Senarai Item */}
      <div className="card" style={{ padding: '20px' }}>
        <h3 style={{ marginTop: 0 }}>Your Cart</h3>

        <ul className="cart-list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              line={item}
              onChangeQty={changeQty}
              onRemove={removeFromCart}
            />
          ))}
        </ul>

        <hr style={{ margin: '20px 0', border: 0, borderTop: '1px solid #eee' }} />

        <p
          className="cart-total"
          style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'right', margin: 0 }}
        >
          Total: RM {total.toFixed(2)}
        </p>
      </div>

      {/* Bahagian Kanan: Borang Checkout */}
      <div>
        {error && (
          <p className="field-error" role="alert">{error}</p>
        )}
        <CheckoutForm
          defaultValue={user?.displayName ?? ''}
          onPlaceOrder={handlePlaceOrder}
        />
        {busy && <p className="muted">Placing order…</p>}
      </div>
    </div>
  )
}