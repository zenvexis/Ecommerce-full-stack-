import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'

export default function AdminDashboardPage() {
  const { authAxios } = useAuth()
  const [summary, setSummary] = useState({ users: 0, products: 0, orders: 0 })

  useEffect(() => {
    async function load() {
      const [u, p, o] = await Promise.all([
        authAxios.get('/api/users'),
        authAxios.get('/api/products'),
        authAxios.get('/api/orders'),
      ])
      setSummary({
        users: u.data.length,
        products: p.data.length,
        orders: o.data.length,
      })
    }
    load().catch(() => { })
  }, [authAxios])

  return (
    <div className="admin-dashboard fade-in-up">
      <header className="dashboard-header">
        <h2>Business Overview</h2>
        <p className="text-muted">Welcome back, Admin. Here's what's happening today.</p>
      </header>

      <div className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-primary-light text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{summary.users}</div>
            <div className="stat-label">Total Customers</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-secondary-light text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{summary.products}</div>
            <div className="stat-label">Active Products</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-accent-light text-accent">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{summary.orders}</div>
            <div className="stat-label">Total Orders</div>
          </div>
        </div>
      </div>
    </div>
  )
}





