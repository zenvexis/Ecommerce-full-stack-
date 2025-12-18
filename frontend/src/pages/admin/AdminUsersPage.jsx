import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PaginatedTable from '../../components/common/PaginatedTable'

export default function AdminUsersPage() {
  const { authAxios } = useAuth()
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [data, setData] = useState({ content: [], totalElements: 0 })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    async function load() {
      const res = await authAxios.get('/api/users/paginated', { params: { page, size } })
      setData(res.data)
    }
    load().catch(() => { })
  }, [authAxios, page, size])

  const filtered =
    filter.trim().length === 0
      ? data.content
      : data.content.filter((u) => {
        const term = filter.toLowerCase()
        return (
          u.username?.toLowerCase().includes(term) ||
          u.email?.toLowerCase().includes(term) ||
          u.firstName?.toLowerCase().includes(term) ||
          u.lastName?.toLowerCase().includes(term)
        )
      })

  return (
    <div>
      <h2>Customers</h2>
      <PaginatedTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'username', label: 'Username' },
          { key: 'email', label: 'Email' },
          { key: 'firstName', label: 'First name' },
          { key: 'lastName', label: 'Last name' },
          {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="btn btn-outline"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderColor: '#dc2626', color: '#dc2626' }}
                  onClick={async () => {
                    if (!window.confirm(`Delete user ${row.username}?`)) return
                    await authAxios.delete(`/api/users/${row.id}`)
                    const res = await authAxios.get('/api/users/paginated', { params: { page, size } })
                    setData(res.data)
                  }}
                >
                  Delete
                </button>
              </div>
            )
          }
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



