import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import PaginatedTable from '../components/common/PaginatedTable'

export default function OrdersPage() {
  const { authAxios, user } = useAuth()
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [data, setData] = useState({ content: [], totalElements: 0 })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    async function load() {
      // For demo we pull all orders; ideally backend would expose /api/orders/user/{id}/paginated
      const res = await authAxios.get('/api/orders/paginated', { params: { page, size } })
      const mine = res.data.content.filter((o) => o.user?.id === user.id)
      setData({ content: mine, totalElements: mine.length })
    }
    if (user) {
      load().catch(() => {})
    }
  }, [authAxios, page, size, user])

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
      <h1>My orders</h1>
      <PaginatedTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'status', label: 'Status' },
          { key: 'totalAmount', label: 'Total' },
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





