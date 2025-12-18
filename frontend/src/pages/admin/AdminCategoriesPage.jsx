import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PaginatedTable from '../../components/common/PaginatedTable'

export default function AdminCategoriesPage() {
  const { authAxios } = useAuth()
  const [categories, setCategories] = useState([])
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [filter, setFilter] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [error, setError] = useState(null)

  async function load() {
    const res = await authAxios.get('/api/categories')
    setCategories(res.data)
  }

  useEffect(() => {
    load().catch(() => { })
  }, [])

  const filtered =
    filter.trim().length === 0
      ? categories
      : categories.filter((c) => {
        const term = filter.toLowerCase()
        return c.name?.toLowerCase().includes(term) || c.description?.toLowerCase().includes(term)
      })

  const pageStart = page * size
  const pageRows = filtered.slice(pageStart, pageStart + size)

  const handleEdit = (cat) => {
    setEditing(cat)
    setForm({ name: cat.name || '', description: cat.description || '' })
  }

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return
    await authAxios.delete(`/api/categories/${cat.id}`)
    await load()
    if (editing?.id === cat.id) {
      setEditing(null)
      setForm({ name: '', description: '' })
    }
  }

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (editing) {
        await authAxios.put(`/api/categories/${editing.id}`, { ...editing, ...form })
      } else {
        await authAxios.post('/api/categories', form)
      }
      await load()
      setEditing(null)
      setForm({ name: '', description: '' })
    } catch (err) {
      setError(err.response?.data || 'Failed to save category')
    }
  }

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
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
  ]

  return (
    <div>
      <h2>Categories</h2>

      <div className="card-grid" style={{ gridTemplateColumns: '1fr', marginBottom: '2rem' }}>
        <form className="auth-form" onSubmit={handleSubmit} style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>{editing ? 'Edit Category' : 'Add New Category'}</h3>
          {error && <p className="auth-error">{error}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
            <input
              className="input"
              name="name"
              placeholder="Category Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              className="input"
              name="description"
              placeholder="Description (optional)"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary">
              {editing ? 'Update Category' : 'Create Category'}
            </button>
            {editing && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditing(null)
                  setForm({ name: '', description: '' })
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <PaginatedTable
        columns={columns}
        rows={pageRows}
        page={page}
        size={size}
        totalElements={filtered.length}
        onPageChange={setPage}
        globalFilter={filter}
        onGlobalFilterChange={setFilter}
      />
    </div>
  )
}



