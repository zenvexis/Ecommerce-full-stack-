import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE 
  ? `${import.meta.env.VITE_API_BASE}/api` 
  : (import.meta.env.VITE_API_URL || 'http://localhost:8080/api')

export default function LocationDropdown({ value, onChange, placeholder = 'Select Location' }) {
  const [provinces, setProvinces] = useState([])
  const [districts, setDistricts] = useState([])
  const [sectors, setSectors] = useState([])
  const [cells, setCells] = useState([])
  const [villages, setVillages] = useState([])

  const [selectedProvince, setSelectedProvince] = useState(null)
  const [selectedDistrict, setSelectedDistrict] = useState(null)
  const [selectedSector, setSelectedSector] = useState(null)
  const [selectedCell, setSelectedCell] = useState(null)
  const [selectedVillage, setSelectedVillage] = useState(null)

  const [loading, setLoading] = useState({
    provinces: false,
    districts: false,
    sectors: false,
    cells: false,
    villages: false
  })

  // Load provinces on mount
  useEffect(() => {
    loadProvinces()
  }, [])

  // Initialize from value prop if provided
  useEffect(() => {
    if (value) {
      // If value is an object with location hierarchy, initialize selections
      if (typeof value === 'object' && value.villageId) {
        initializeFromValue(value)
      }
    }
  }, [value])

  const initializeFromValue = async (locationValue) => {
    // This would require additional API calls to get the full hierarchy
    // For now, we'll just set the village if provided
    if (locationValue.villageId) {
      try {
        const response = await axios.get(`${API_BASE_URL}/locations/villages/${locationValue.villageId}`)
        const village = response.data
        // Load the hierarchy backwards
        // This is a simplified version - you might want to add endpoints to get full hierarchy
      } catch (error) {
        console.error('Error initializing location:', error)
      }
    }
  }

  const loadProvinces = async () => {
    setLoading(prev => ({ ...prev, provinces: true }))
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/provinces`)
      setProvinces(response.data || [])
    } catch (error) {
      console.error('Error loading provinces:', error)
      console.error('Error details:', error.response?.data)
      console.error('API URL:', `${API_BASE_URL}/locations/provinces`)
      setProvinces([])
    } finally {
      setLoading(prev => ({ ...prev, provinces: false }))
    }
  }

  const handleProvinceChange = async (e) => {
    const provinceId = e.target.value
    if (!provinceId) {
      setSelectedProvince(null)
      setDistricts([])
      setSectors([])
      setCells([])
      setVillages([])
      setSelectedDistrict(null)
      setSelectedSector(null)
      setSelectedCell(null)
      setSelectedVillage(null)
      onChange(null)
      return
    }

    const province = provinces.find(p => p.id === parseInt(provinceId))
    if (!province) {
      console.error('Province not found:', provinceId)
      return
    }
    
    setSelectedProvince(province)
    setDistricts([])
    setSectors([])
    setCells([])
    setVillages([])
    setSelectedDistrict(null)
    setSelectedSector(null)
    setSelectedCell(null)
    setSelectedVillage(null)

    if (!province.code) {
      console.error('Province missing code:', province)
      return
    }

    setLoading(prev => ({ ...prev, districts: true }))
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/districts/province/${encodeURIComponent(province.code)}`)
      setDistricts(response.data || [])
    } catch (error) {
      console.error('Error loading districts:', error)
      console.error('Error details:', error.response?.data)
      console.error('Province code:', province.code)
      setDistricts([])
    } finally {
      setLoading(prev => ({ ...prev, districts: false }))
    }
  }

  const handleDistrictChange = async (e) => {
    const districtId = e.target.value
    if (!districtId) {
      setSelectedDistrict(null)
      setSectors([])
      setCells([])
      setVillages([])
      setSelectedSector(null)
      setSelectedCell(null)
      setSelectedVillage(null)
      onChange(null)
      return
    }

    const district = districts.find(d => d.id === parseInt(districtId))
    if (!district || !district.code) {
      console.error('District not found or missing code:', district)
      return
    }
    
    setSelectedDistrict(district)
    setSectors([])
    setCells([])
    setVillages([])
    setSelectedSector(null)
    setSelectedCell(null)
    setSelectedVillage(null)

    setLoading(prev => ({ ...prev, sectors: true }))
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/sectors/district/${encodeURIComponent(district.code)}`)
      setSectors(response.data || [])
    } catch (error) {
      console.error('Error loading sectors:', error)
      console.error('Error details:', error.response?.data)
      setSectors([])
    } finally {
      setLoading(prev => ({ ...prev, sectors: false }))
    }
  }

  const handleSectorChange = async (e) => {
    const sectorId = e.target.value
    if (!sectorId) {
      setSelectedSector(null)
      setCells([])
      setVillages([])
      setSelectedCell(null)
      setSelectedVillage(null)
      onChange(null)
      return
    }

    const sector = sectors.find(s => s.id === parseInt(sectorId))
    if (!sector || !sector.code) {
      console.error('Sector not found or missing code:', sector)
      return
    }
    
    setSelectedSector(sector)
    setCells([])
    setVillages([])
    setSelectedCell(null)
    setSelectedVillage(null)

    setLoading(prev => ({ ...prev, cells: true }))
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/cells/sector/${encodeURIComponent(sector.code)}`)
      setCells(response.data || [])
    } catch (error) {
      console.error('Error loading cells:', error)
      console.error('Error details:', error.response?.data)
      setCells([])
    } finally {
      setLoading(prev => ({ ...prev, cells: false }))
    }
  }

  const handleCellChange = async (e) => {
    const cellId = e.target.value
    if (!cellId) {
      setSelectedCell(null)
      setVillages([])
      setSelectedVillage(null)
      onChange(null)
      return
    }

    const cell = cells.find(c => c.id === parseInt(cellId))
    if (!cell || !cell.code) {
      console.error('Cell not found or missing code:', cell)
      return
    }
    
    setSelectedCell(cell)
    setVillages([])
    setSelectedVillage(null)

    setLoading(prev => ({ ...prev, villages: true }))
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/villages/cell/${encodeURIComponent(cell.code)}`)
      setVillages(response.data || [])
    } catch (error) {
      console.error('Error loading villages:', error)
      console.error('Error details:', error.response?.data)
      setVillages([])
    } finally {
      setLoading(prev => ({ ...prev, villages: false }))
    }
  }

  const handleVillageChange = (e) => {
    const villageId = e.target.value
    if (!villageId) {
      setSelectedVillage(null)
      onChange(null)
      return
    }

    const village = villages.find(v => v.id === parseInt(villageId))
    setSelectedVillage(village)
    
    // Call onChange with the complete location hierarchy
    onChange({
      province: selectedProvince,
      district: selectedDistrict,
      sector: selectedSector,
      cell: selectedCell,
      village: village,
      villageId: village.id,
      villageCode: village.code,
      villageName: village.name
    })
  }

  return (
    <div className="location-dropdown" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Province */}
      <div>
        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
          Province *
        </label>
        <select
          className="input"
          value={selectedProvince?.id || ''}
          onChange={handleProvinceChange}
          disabled={loading.provinces}
          required
        >
          <option value="">{loading.provinces ? 'Loading...' : 'Select Province'}</option>
          {provinces.length === 0 && !loading.provinces && (
            <option value="" disabled>No provinces available. Please add provinces in Admin Panel.</option>
          )}
          {provinces.map(province => (
            <option key={province.id} value={province.id}>
              {province.name} {province.code ? `(${province.code})` : ''}
            </option>
          ))}
        </select>
      </div>

      {/* District */}
      {selectedProvince && (
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
            District *
          </label>
          <select
            className="input"
            value={selectedDistrict?.id || ''}
            onChange={handleDistrictChange}
            disabled={loading.districts || !selectedProvince}
            required
          >
            <option value="">{loading.districts ? 'Loading...' : 'Select District'}</option>
            {districts.map(district => (
              <option key={district.id} value={district.id}>
                {district.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Sector */}
      {selectedDistrict && (
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
            Sector *
          </label>
          <select
            className="input"
            value={selectedSector?.id || ''}
            onChange={handleSectorChange}
            disabled={loading.sectors || !selectedDistrict}
            required
          >
            <option value="">{loading.sectors ? 'Loading...' : 'Select Sector'}</option>
            {sectors.map(sector => (
              <option key={sector.id} value={sector.id}>
                {sector.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Cell */}
      {selectedSector && (
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
            Cell *
          </label>
          <select
            className="input"
            value={selectedCell?.id || ''}
            onChange={handleCellChange}
            disabled={loading.cells || !selectedSector}
            required
          >
            <option value="">{loading.cells ? 'Loading...' : 'Select Cell'}</option>
            {cells.map(cell => (
              <option key={cell.id} value={cell.id}>
                {cell.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Village */}
      {selectedCell && (
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
            Village *
          </label>
          <select
            className="input"
            value={selectedVillage?.id || ''}
            onChange={handleVillageChange}
            disabled={loading.villages || !selectedCell}
            required
          >
            <option value="">{loading.villages ? 'Loading...' : 'Select Village'}</option>
            {villages.map(village => (
              <option key={village.id} value={village.id}>
                {village.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}

