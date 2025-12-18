import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PaginatedTable from '../../components/common/PaginatedTable'

export default function AdminProductsPage() {
  const { authAxios } = useAuth()
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [data, setData] = useState({ content: [], totalElements: 0 })
  const [filter, setFilter] = useState('')
  const [categories, setCategories] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    stockQuantity: '',
    imageUrl: '',
    available: true,
    categoryIds: [],
  })
  const [error, setError] = useState(null)
  const [file, setFile] = useState(null)

  useEffect(() => {
    async function load() {
      const [prodRes, catRes] = await Promise.all([
        authAxios.get('/api/products/paginated', { params: { page, size } }),
        authAxios.get('/api/categories'),
      ])
      setData(prodRes.data)
      setCategories(catRes.data)
    }
    load().catch(() => {})
  }, [authAxios, page, size])

  const filtered =
    filter.trim().length === 0
      ? data.content
      : data.content.filter((p) => {
          const term = filter.toLowerCase()
          return (
            p.name?.toLowerCase().includes(term) ||
            p.description?.toLowerCase().includes(term) ||
            String(p.price).includes(term)
          )
        })

  const handleEdit = (product) => {
    setEditing(product)
    setForm({
      name: product.name || '',
      price: product.price ?? '',
      description: product.description || '',
      stockQuantity: product.stockQuantity ?? '',
      imageUrl: product.imageUrl || '',
      available: product.available ?? true,
      categoryIds: (product.categories || []).map((c) => c.id),
    })
  }

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete product "${product.name}"?`)) return
    await authAxios.delete(`/api/products/${product.id}`)
    const res = await authAxios.get('/api/products/paginated', { params: { page, size } })
    setData(res.data)
    if (editing?.id === product.id) {
      setEditing(null)
      setForm({
        name: '',
        price: '',
        description: '',
        stockQuantity: '',
        imageUrl: '',
        available: true,
        categoryIds: [],
      })
    }
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleCategoryToggle = (id) => {
    setForm((f) => {
      const exists = f.categoryIds.includes(id)
      return {
        ...f,
        categoryIds: exists ? f.categoryIds.filter((cid) => cid !== id) : [...f.categoryIds, id],
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    const payload = {
      name: form.name,
      price: Number(form.price),
      description: form.description,
      stockQuantity: form.stockQuantity === '' ? null : Number(form.stockQuantity),
      imageUrl: form.imageUrl,
      available: form.available,
      categories: form.categoryIds.map((id) => ({ id })),
    }

    try {
      let saved
      if (editing) {
        const res = await authAxios.put(`/api/products/${editing.id}`, { ...editing, ...payload })
        saved = res.data
      } else {
        const res = await authAxios.post('/api/products', payload)
        saved = res.data
      }

      // If an image file was selected, upload it separately
      if (file && saved?.id) {
        const formData = new FormData()
        formData.append('file', file)
        await authAxios.post(`/api/products/${saved.id}/image`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
      }
      const res = await authAxios.get('/api/products/paginated', { params: { page, size } })
      setData(res.data)
      setEditing(null)
      setForm({
        name: '',
        price: '',
        description: '',
        stockQuantity: '',
        imageUrl: '',
        available: true,
        categoryIds: [],
      })
      setFile(null)
    } catch (err) {
      setError(err.response?.data || 'Failed to save product')
    }
  }

  return (
    <div>
      <h2>Products</h2>

      <form className="auth-form" onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>{editing ? 'Edit product' : 'Add new product'}</h3>
        {error && <p className="auth-error">{error}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '0.6rem' }}>
          <input
            className="input"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleFormChange}
            required
          />
          <input
            className="input"
            name="price"
            type="number"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={handleFormChange}
            required
          />
          <input
            className="input"
            name="stockQuantity"
            type="number"
            placeholder="Stock quantity"
            value={form.stockQuantity}
            onChange={handleFormChange}
          />
          <input
            className="input"
            name="imageUrl"
            placeholder="Image URL (optional, if not uploading file)"
            value={form.imageUrl}
            onChange={handleFormChange}
          />
          <input
            className="input"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </div>
        <textarea
          className="input"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleFormChange}
          rows={3}
          style={{ borderRadius: '1rem' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            id="available"
            type="checkbox"
            name="available"
            checked={form.available}
            onChange={handleFormChange}
          />
          <label htmlFor="available" style={{ fontSize: '0.85rem' }}>
            Available
          </label>
        </div>
        <div>
          <p style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>Categories</p>
          <div className="chip-row">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${form.categoryIds.includes(c.id) ? 'chip-selected' : ''}`}
                onClick={() => handleCategoryToggle(c.id)}
              >
                {c.name}
              </button>
            ))}
            {categories.length === 0 && <span style={{ fontSize: '0.85rem' }}>No categories yet.</span>}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn btn-primary">
            {editing ? 'Update product' : 'Create product'}
          </button>
          {editing && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setEditing(null)
                setForm({
                  name: '',
                  price: '',
                  description: '',
                  stockQuantity: '',
                  imageUrl: '',
                  available: true,
                  categoryIds: [],
                })
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <PaginatedTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Name' },
          { key: 'price', label: 'Price' },
          { key: 'available', label: 'Available' },
          {
            key: 'categories',
            label: 'Categories',
            render: (_, row) => (row.categories || []).map((c) => c.name).join(', '),
          },
          {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => handleEdit(row)}>
                  Edit
                </button>
                <button type="button" className="btn btn-outline" onClick={() => handleDelete(row)}>
                  Delete
                </button>
              </div>
            ),
          },
        ]}
        rows={filtered}
        page={page}
        size={size}
        totalElements={data.totalElements}
        onPageChange={setPage}
        globalFilter={filter}
        onGlobalFilterChange={setFilter}
      />
    </div>
  )
}


