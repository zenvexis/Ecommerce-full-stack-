import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../cart/CartContext'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addItem } = useCart()

  useEffect(() => {
    async function load() {
      const res = await axios.get(`${API_BASE}/api/products/${id}`)
      setProduct(res.data)
    }
    load().catch(() => {})
  }, [id])

  if (!product) return <p>Loading...</p>

  return (
    <div className="product-detail">
      <div className="product-detail-image">
        {product.imageUrl && (
          <img
            src={`${API_BASE}${product.imageUrl}`}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '1.2rem' }}
          />
        )}
      </div>
      <div className="product-detail-body">
        <h1>{product.name}</h1>
        <p className="product-price">${product.price}</p>
        <p>{product.description}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addItem(product, 1)}
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}


