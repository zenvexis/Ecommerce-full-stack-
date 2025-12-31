import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

export default function ProductsPage() {
  const [page, setPage] = useState(0)
  const [size] = useState(8)
  const [data, setData] = useState({ content: [], totalElements: 0 })
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function load() {
      const res = await axios.get(`${API_BASE}/api/products/paginated`, {
        params: { page, size },
      })
      setData(res.data)
    }
    load().catch(() => {})
  }, [page, size])

  const filtered =
    search.trim().length === 0
      ? data.content
      : data.content.filter((p) => {
          const term = search.toLowerCase()
          return (
            p.name?.toLowerCase().includes(term) ||
            p.description?.toLowerCase().includes(term) ||
            String(p.price).includes(term)
          )
        })

  const totalPages = Math.max(1, Math.ceil(data.totalElements / size))

  return (
    <div>
      <h1>All products</h1>
      <div className="table-toolbar" style={{ marginBottom: '1rem', justifyContent: 'space-between' }}>
        <input
          type="search"
          className="input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 300 }}
        />
      </div>
      <div className="card-grid">
        {filtered.map((p) => (
          <article key={p.id} className="product-card">
            <div className="product-thumb" />
            <div className="product-body">
              <h3>{p.name}</h3>
              <p className="product-price">${p.price}</p>
              <p className="product-description">{p.description}</p>
              <div className="product-actions">
                <Link to={`/products/${p.id}`} className="btn btn-outline">
                  View
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="pagination" style={{ marginTop: '1.25rem' }}>
        <button type="button" className="btn btn-outline" disabled={page === 0} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span className="pagination-info">
          Page {page + 1} of {totalPages}
        </span>
        <button
          type="button"
          className="btn btn-outline"
          disabled={page >= totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}





