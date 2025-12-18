import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PaginatedTable from '../../components/common/PaginatedTable'

export default function AdminOrdersPage() {
  const { authAxios } = useAuth()
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [data, setData] = useState({ content: [], totalElements: 0 })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    async function load() {
      const res = await authAxios.get('/api/orders/paginated', { params: { page, size } })
      setData(res.data)
    }
    load().catch(() => { })
  }, [authAxios, page, size])

  const filtered =
    filter.trim().length === 0
      ? data.content
      : data.content.filter((o) => {
        const term = filter.toLowerCase()
        return (
          String(o.id).includes(term) ||
          o.status?.toLowerCase().includes(term) ||
          String(o.totalAmount).includes(term)
        )
      })

  return (
    <div>
      <h2>Orders</h2>
      <PaginatedTable
        columns={[
          { key: 'id', label: 'ID' },
          {
            key: 'status',
            label: 'Status',
            render: (status) => {
              let color = 'var(--text-main)'
              let bg = '#f3f4f6'
              if (status === 'PENDING') { color = '#d97706'; bg = '#fef3c7'; }
              else if (status === 'PROCESSING') { color = '#2563eb'; bg = '#dbeafe'; }
              else if (status === 'SHIPPED') { color = '#7c3aed'; bg = '#ede9fe'; }
              else if (status === 'DELIVERED') { color = '#059669'; bg = '#d1fae5'; }
              else if (status === 'CANCELLED') { color = '#dc2626'; bg = '#fee2e2'; }

              return (
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color,
                  backgroundColor: bg
                }}>
                  {status}
                </span>
              )
            }
          },
          { key: 'totalAmount', label: 'Total', render: (val) => `$${val}` },
          {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {row.status === 'PENDING' && (
                  <>
                    <button
                      className="btn btn-primary"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                      onClick={async () => {
                        if (!window.confirm('Approve this order?')) return
                        await authAxios.put(`/api/orders/${row.id}`, { status: 'PROCESSING' })
                        const res = await authAxios.get('/api/orders/paginated', { params: { page, size } })
                        setData(res.data)
                      }}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-outline"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderColor: '#dc2626', color: '#dc2626' }}
                      onClick={async () => {
                        if (!window.confirm('Reject this order?')) return
                        await authAxios.put(`/api/orders/${row.id}`, { status: 'CANCELLED' })
                        const res = await authAxios.get('/api/orders/paginated', { params: { page, size } })
                        setData(res.data)
                      }}
                    >
                      Reject
                    </button>
                  </>
                )}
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



