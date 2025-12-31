import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user, authAxios } = useAuth()
  const [items, setItems] = useState([])

  useEffect(() => {
    // Clear cart when user logs out
    if (!user) {
      setItems([])
    }
  }, [user])

  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i,
        )
      }
      return [...prev, { product, quantity }]
    })
  }

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }

  const clearCart = () => setItems([])

  const total = items.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0)

  const checkout = async () => {
    if (!user) {
      throw new Error('You must be logged in to place an order.')
    }
    if (items.length === 0) {
      throw new Error('Cart is empty.')
    }

    const orderPayload = {
      user: { id: user.id },
      orderItems: items.map((i) => ({
        quantity: i.quantity,
        unitPrice: i.product.price,
        totalPrice: Number(i.product.price) * i.quantity,
        product: { id: i.product.id },
      })),
    }

    const res = await authAxios.post('/api/orders', orderPayload)
    clearCart()
    return res.data
  }

  const value = { items, addItem, removeItem, clearCart, total, checkout }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}





