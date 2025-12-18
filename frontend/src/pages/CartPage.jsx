import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../cart/CartContext'
import { useAuth } from '../auth/AuthContext'

export default function CartPage() {
  const { items, removeItem, clearCart, total, checkout } = useCart()
  const { user } = useAuth()
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleCheckout = async () => {
    setMessage(null)
    setError(null)
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/cart' } } })
      return
    }
    try {
      setLoading(true)
      const order = await checkout()
      setMessage(`Order ${order.orderNumber || order.id} placed successfully.`)
    } catch (e) {
      setError(e.message || 'Checkout failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Your cart</h1>
      {message && <p className="auth-success">{message}</p>}
      {error && <p className="auth-error">{error}</p>}
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.product.id}>
                  <td>{i.product.name}</td>
                  <td>{i.quantity}</td>
                  <td>${i.product.price}</td>
                  <td>${Number(i.product.price) * i.quantity}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => removeItem(i.product.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: '2rem', background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ marginBottom: '1rem' }}>Shipping Address</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input className="input" placeholder="Street Address" required />
              <input className="input" placeholder="City" required />
              <input className="input" placeholder="State/Province" required />
              <input className="input" placeholder="Postal Code" required />
            </div>
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button type="button" className="btn btn-outline" onClick={clearCart}>
              Clear Cart
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Amount</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>${total.toFixed(2)}</div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={(e) => {
                  // Simple validation check
                  const inputs = e.currentTarget.closest('div').parentElement.previousElementSibling.querySelectorAll('input');
                  let valid = true;
                  inputs.forEach(i => {
                    if (!i.value) {
                      valid = false;
                      i.style.borderColor = 'red';
                    } else {
                      i.style.borderColor = '';
                    }
                  });

                  if (valid) {
                    handleCheckout();
                  } else {
                    setError('Please fill in all address fields.');
                  }
                }}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Checkout'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}


