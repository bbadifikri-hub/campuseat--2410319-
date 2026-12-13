import { useCallback,useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  //useCallback is used to memoize the functions so that they are not recreated on every render, which can help with performance when passing them down to child components.

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === item.id)
      if (ex) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { ...item, qty: 1 }]
    })
  }, [setCart])

  const changeQty = useCallback((id, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    )
  }, [setCart])

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }, [setCart])

  //TODO 1
  const clearCart = useCallback(() => { setCart([]) }, [setCart])

  //useMEMO: objek value baru bila cart berubah
  const value = useMemo(() => {
    const count = cart.reduce((s, i) => s + (Number(i.qty) || 0), 0)
    const total = cart.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.qty) || 0), 0)
    return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
  }, [cart, addToCart, changeQty, removeFromCart, clearCart])
  
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}