import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PaginatedTable from '../../components/common/PaginatedTable'
import { useToast } from '../../context/ToastContext'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

export default function AdminLocationsPage() {
  const { authAxios } = useAuth()
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = useState('provinces')
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [filter, setFilter] = useState('')

  // Data states
  const [provinces, setProvinces] = useState([])
  const [districts, setDistricts] = useState([])
  const [sectors, setSectors] = useState([])
  const [cells, setCells] = useState([])
  const [villages, setVillages] = useState([])

  // Form states
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ code: '', name: '', parentId: null })

  // Parent options for hierarchical selection
  const [provinceOptions, setProvinceOptions] = useState([])
  const [districtOptions, setDistrictOptions] = useState([])
  const [sectorOptions, setSectorOptions] = useState([])
  const [cellOptions, setCellOptions] = useState([])

  useEffect(() => {
    loadData()
  }, [activeTab])

  const loadData = async () => {
    try {
      switch (activeTab) {
        case 'provinces':
          const provRes = await authAxios.get('/api/locations/provinces')
          setProvinces(provRes.data)
          break
        case 'districts':
          const [distRes, provOpts] = await Promise.all([
            authAxios.get('/api/locations/districts'),
            authAxios.get('/api/locations/provinces')
          ])
          setDistricts(distRes.data)
          setProvinceOptions(provOpts.data)
          break
        case 'sectors':
          const [sectRes, distOpts] = await Promise.all([
            authAxios.get('/api/locations/sectors'),
            authAxios.get('/api/locations/districts')
          ])
          setSectors(sectRes.data)
          setDistrictOptions(distOpts.data)
          break
        case 'cells':
          const [cellRes, sectOpts] = await Promise.all([
            authAxios.get('/api/locations/cells'),
            authAxios.get('/api/locations/sectors')
          ])
          setCells(cellRes.data)
          setSectorOptions(sectOpts.data)
          break
        case 'villages':
          const [villRes, cellOpts] = await Promise.all([
            authAxios.get('/api/locations/villages'),
            authAxios.get('/api/locations/cells')
          ])
          setVillages(villRes.data)
          setCellOptions(cellOpts.data)
          break
      }
    } catch (error) {
      console.error('Error loading locations:', error)
      addToast('Failed to load locations', 'error')
    }
  }

  const handleEdit = (item) => {
    setEditing(item)
    setForm({
      code: item.code || '',
      name: item.name || '',
      parentId: getParentId(item)
    })
  }

  const getParentId = (item) => {
    if (activeTab === 'districts') return item.province?.id || null
    if (activeTab === 'sectors') return item.district?.id || null
    if (activeTab === 'cells') return item.sector?.id || null
    if (activeTab === 'villages') return item.cell?.id || null
    return null
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete ${activeTab.slice(0, -1)} "${item.name}"?`)) return
    
    try {
      const endpoint = `/api/locations/${activeTab}/${item.id}`
      await authAxios.delete(endpoint)
      addToast(`${activeTab.slice(0, -1)} deleted successfully`, 'success')
      loadData()
      if (editing?.id === item.id) {
        setEditing(null)
        setForm({ code: '', name: '', parentId: null })
      }
    } catch (error) {
      addToast(error.response?.data || 'Failed to delete', 'error')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = buildPayload()
      
      if (editing) {
        await authAxios.put(`/api/locations/${activeTab}/${editing.id}`, payload)
        addToast(`${activeTab.slice(0, -1)} updated successfully`, 'success')
      } else {
        await authAxios.post(`/api/locations/${activeTab}`, payload)
        addToast(`${activeTab.slice(0, -1)} created successfully`, 'success')
      }
      
      loadData()
      setEditing(null)
      setForm({ code: '', name: '', parentId: null })
    } catch (error) {
      addToast(error.response?.data || 'Failed to save', 'error')
    }
  }

  const buildPayload = () => {
    const base = { code: form.code, name: form.name }
    
    switch (activeTab) {
      case 'districts':
        return { ...base, province: { id: form.parentId } }
      case 'sectors':
        return { ...base, district: { id: form.parentId } }
      case 'cells':
        return { ...base, sector: { id: form.parentId } }
      case 'villages':
        return { ...base, cell: { id: form.parentId } }
      default:
        return base
    }
  }

  const getCurrentData = () => {
    switch (activeTab) {
      case 'provinces': return provinces
      case 'districts': return districts
      case 'sectors': return sectors
      case 'cells': return cells
      case 'villages': return villages
      default: return []
    }
  }

  const getColumns = () => {
    const baseColumns = [
      { key: 'id', label: 'ID' },
      { key: 'code', label: 'Code' },
      { key: 'name', label: 'Name' }
    ]

    if (activeTab === 'districts') {
      baseColumns.push({
        key: 'province',
        label: 'Province',
        render: (_, row) => row.province?.name || '-'
      })
    } else if (activeTab === 'sectors') {
      baseColumns.push({
        key: 'district',
        label: 'District',
        render: (_, row) => row.district?.name || '-'
      })
    } else if (activeTab === 'cells') {
      baseColumns.push({
        key: 'sector',
        label: 'Sector',
        render: (_, row) => row.sector?.name || '-'
      })
    } else if (activeTab === 'villages') {
      baseColumns.push({
        key: 'cell',
        label: 'Cell',
        render: (_, row) => row.cell?.name || '-'
      })
    }

    baseColumns.push({
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEdit(row)}>
            Edit
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => handleDelete(row)}>
            Delete
          </button>
        </div>
      )
    })

    return baseColumns
  }

  const getParentLabel = () => {
    switch (activeTab) {
      case 'districts': return 'Province'
      case 'sectors': return 'District'
      case 'cells': return 'Sector'
      case 'villages': return 'Cell'
      default: return ''
    }
  }

  const getParentOptions = () => {
    switch (activeTab) {
      case 'districts': return provinceOptions
      case 'sectors': return districtOptions
      case 'cells': return sectorOptions
      case 'villages': return cellOptions
      default: return []
    }
  }

  const tabs = [
    { id: 'provinces', label: 'Provinces' },
    { id: 'districts', label: 'Districts' },
    { id: 'sectors', label: 'Sectors' },
    { id: 'cells', label: 'Cells' },
    { id: 'villages', label: 'Villages' }
  ]

  const currentData = getCurrentData()
  const filteredData = filter.trim()
    ? currentData.filter(item => 
        item.name?.toLowerCase().includes(filter.toLowerCase()) ||
        item.code?.toLowerCase().includes(filter.toLowerCase()) ||
        String(item.id).includes(filter)
      )
    : currentData

  return (
    <div>
      <h2>Location Management</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        Manage provinces, districts, sectors, cells, and villages. Follow the hierarchy: Province → District → Sector → Cell → Village
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-light)' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id)
              setPage(0)
              setFilter('')
              setEditing(null)
              setForm({ code: '', name: '', parentId: null })
            }}
            className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '0', borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent', marginBottom: '-2px' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form */}
      <form className="auth-form" onSubmit={handleSubmit} style={{ marginBottom: '1.5rem', background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)' }}>
        <h3 style={{ margin: '0 0 1rem 0' }}>
          {editing ? `Edit ${activeTab.slice(0, -1)}` : `Add New ${activeTab.slice(0, -1)}`}
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <input
            className="input"
            placeholder="Code (e.g., PROV001)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          {activeTab !== 'provinces' && (
            <select
              className="input"
              value={form.parentId || ''}
              onChange={(e) => setForm({ ...form, parentId: e.target.value ? parseInt(e.target.value) : null })}
              required
            >
              <option value="">Select {getParentLabel()}</option>
              {getParentOptions().map(opt => (
                <option key={opt.id} value={opt.id}>
                  {opt.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary">
            {editing ? 'Update' : 'Create'}
          </button>
          {editing && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setEditing(null)
                setForm({ code: '', name: '', parentId: null })
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Table */}
      <PaginatedTable
        columns={getColumns()}
        rows={filteredData}
        page={page}
        size={size}
        totalElements={filteredData.length}
        onPageChange={setPage}
        globalFilter={filter}
        onGlobalFilterChange={setFilter}
      />
    </div>
  )
}

