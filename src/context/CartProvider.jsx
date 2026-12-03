import { useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  const count = useMemo(
    () => cart.reduce((s, i) => s + (Number(i.qty) || 0), 0),
    [cart],
  )
  const total = useMemo(
    () => cart.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.qty) || 0), 0),
    [cart],
  )

  function addToCart(item) {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === item.id)
      if (ex) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { ...item, qty: 1 }]
    })
  }
  function changeQty(id, qty) {
    if (qty <= 0) return removeFromCart(id)
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)))
  }
  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }
  function clearCart() { setCart([]) }

  const value = { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}