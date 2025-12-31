import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE 
  ? `${import.meta.env.VITE_API_BASE}/api` 
  : (import.meta.env.VITE_API_URL || 'http://localhost:8080/api')

export default function GlobalSearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [isLoading, setIsLoading] = useState(false)
  const searchRef = useRef(null)
  const resultsRef = useRef(null)
  const navigate = useNavigate()

  // Debounce search
  useEffect(() => {
    if (!query.trim()) {
      setResults(null)
      setIsOpen(false)
      return
    }

    const timeoutId = setTimeout(() => {
      performSearch(query)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const performSearch = async (searchQuery) => {
    setIsLoading(true)
    try {
      const searchUrl = `${API_BASE_URL}/search?q=${encodeURIComponent(searchQuery)}`
      console.log('Searching:', searchUrl) // Debug log
      const response = await axios.get(searchUrl)
      console.log('Search results:', response.data) // Debug log
      setResults(response.data)
      setIsOpen(true)
      setSelectedIndex(-1)
    } catch (error) {
      console.error('Search error:', error)
      console.error('Error response:', error.response)
      console.error('API Base URL:', API_BASE_URL)
      // Set empty results instead of null to show error message
      setResults({
        products: [],
        categories: [],
        orders: [],
        users: [],
        totalResults: 0,
        error: error.response?.status === 403 || error.response?.status === 401 
          ? 'Search requires authentication' 
          : error.response?.status === 404
          ? 'Search endpoint not found'
          : 'Search failed. Please try again.'
      })
      setIsOpen(true)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (!isOpen || !results) return

    const allItems = [
      ...(results.products || []),
      ...(results.categories || []),
      ...(results.orders || []),
      ...(results.users || [])
    ]

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev => 
          prev < allItems.length - 1 ? prev + 1 : prev
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1)
        break
      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && allItems[selectedIndex]) {
          navigateToItem(allItems[selectedIndex])
        } else if (allItems.length > 0) {
          navigateToItem(allItems[0])
        }
        break
      case 'Escape':
        setIsOpen(false)
        setQuery('')
        break
    }
  }

  const navigateToItem = (item) => {
    if (item.url) {
      navigate(item.url)
      setIsOpen(false)
      setQuery('')
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'product':
        return '📦'
      case 'category':
        return '📁'
      case 'order':
        return '📋'
      case 'user':
        return '👤'
      default:
        return '🔍'
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case 'product':
        return 'Product'
      case 'category':
        return 'Category'
      case 'order':
        return 'Order'
      case 'user':
        return 'User'
      default:
        return 'Result'
    }
  }

  const allItems = results ? [
    ...(results.products || []),
    ...(results.categories || []),
    ...(results.orders || []),
    ...(results.users || [])
  ] : []

  return (
    <div className="global-search-container" ref={searchRef} style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
      <div className="global-search-input-wrapper" style={{ position: 'relative' }}>
        <input
          type="search"
          className="input input-lg"
          placeholder="Search products, categories, orders..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setIsOpen(true)}
          style={{
            paddingLeft: '2.5rem',
            paddingRight: isLoading ? '2.5rem' : '1rem'
          }}
        />
        <div style={{
          position: 'absolute',
          left: '0.75rem',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)',
          pointerEvents: 'none'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        {isLoading && (
          <div style={{
            position: 'absolute',
            right: '0.75rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }}>
            <div className="spinner" style={{
              width: '16px',
              height: '16px',
              border: '2px solid var(--border-light)',
              borderTopColor: 'var(--primary)',
              borderRadius: '50%',
              animation: 'spin 0.6s linear infinite'
            }}></div>
          </div>
        )}
      </div>

      {isOpen && results && (
        <div 
          className="global-search-results"
          ref={resultsRef}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: '0.5rem',
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border-light)',
            maxHeight: '500px',
            overflowY: 'auto',
            zIndex: 1000
          }}
        >
          {results.error ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#dc2626' }}>
              {results.error}
            </div>
          ) : allItems.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No results found for "{query}"
            </div>
          ) : (
            <>
              {results.products && results.products.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.75rem 1rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-body)',
                    borderBottom: '1px solid var(--border-light)'
                  }}>
                    Products ({results.products.length})
                  </div>
                  {results.products.map((item, idx) => {
                    const globalIndex = idx
                    return (
                      <div
                        key={item.id}
                        onClick={() => navigateToItem(item)}
                        style={{
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          background: selectedIndex === globalIndex ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                          borderLeft: selectedIndex === globalIndex ? '3px solid var(--primary)' : '3px solid transparent',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{getTypeIcon(item.type)}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                            {item.title}
                          </div>
                          {item.description && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              {item.description}
                            </div>
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          fontWeight: 500
                        }}>
                          {getTypeLabel(item.type)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              {results.categories && results.categories.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.75rem 1rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-body)',
                    borderTop: '1px solid var(--border-light)',
                    borderBottom: '1px solid var(--border-light)'
                  }}>
                    Categories ({results.categories.length})
                  </div>
                  {results.categories.map((item, idx) => {
                    const globalIndex = (results.products?.length || 0) + idx
                    return (
                      <div
                        key={item.id}
                        onClick={() => navigateToItem(item)}
                        style={{
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          background: selectedIndex === globalIndex ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                          borderLeft: selectedIndex === globalIndex ? '3px solid var(--primary)' : '3px solid transparent',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{getTypeIcon(item.type)}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                            {item.title}
                          </div>
                          {item.description && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              {item.description}
                            </div>
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          fontWeight: 500
                        }}>
                          {getTypeLabel(item.type)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              {results.orders && results.orders.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.75rem 1rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-body)',
                    borderTop: '1px solid var(--border-light)',
                    borderBottom: '1px solid var(--border-light)'
                  }}>
                    Orders ({results.orders.length})
                  </div>
                  {results.orders.map((item, idx) => {
                    const globalIndex = (results.products?.length || 0) + (results.categories?.length || 0) + idx
                    return (
                      <div
                        key={item.id}
                        onClick={() => navigateToItem(item)}
                        style={{
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          background: selectedIndex === globalIndex ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                          borderLeft: selectedIndex === globalIndex ? '3px solid var(--primary)' : '3px solid transparent',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{getTypeIcon(item.type)}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                            {item.title}
                          </div>
                          {item.description && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              {item.description}
                            </div>
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          fontWeight: 500
                        }}>
                          {getTypeLabel(item.type)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              {results.users && results.users.length > 0 && (
                <div>
                  <div style={{
                    padding: '0.75rem 1rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-body)',
                    borderTop: '1px solid var(--border-light)',
                    borderBottom: '1px solid var(--border-light)'
                  }}>
                    Users ({results.users.length})
                  </div>
                  {results.users.map((item, idx) => {
                    const globalIndex = (results.products?.length || 0) + (results.categories?.length || 0) + (results.orders?.length || 0) + idx
                    return (
                      <div
                        key={item.id}
                        onClick={() => navigateToItem(item)}
                        style={{
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          background: selectedIndex === globalIndex ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                          borderLeft: selectedIndex === globalIndex ? '3px solid var(--primary)' : '3px solid transparent',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{getTypeIcon(item.type)}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                            {item.title}
                          </div>
                          {item.description && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              {item.description}
                            </div>
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          fontWeight: 500
                        }}>
                          {getTypeLabel(item.type)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}

              {results.totalResults > 0 && (
                <div style={{
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  borderTop: '1px solid var(--border-light)',
                  background: 'var(--bg-body)'
                }}>
                  {results.totalResults} result{results.totalResults !== 1 ? 's' : ''} found
                </div>
              )}
            </>
          )}
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .input-lg {
          font-size: 1rem;
          padding: 0.875rem 1rem;
        }
      `}</style>
    </div>
  )
}
