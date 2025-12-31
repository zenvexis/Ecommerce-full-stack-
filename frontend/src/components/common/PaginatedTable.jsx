import { useEffect } from 'react'
import classNames from 'classnames'
import { filterTableRows } from '../../utils/tableSearch'

export default function PaginatedTable({
  columns,
  rows,
  page,
  size,
  totalElements,
  onPageChange,
  globalFilter,
  onGlobalFilterChange,
}) {
  // Filter rows based on search term across all columns
  const filteredRows = filterTableRows(rows, columns, globalFilter || '')
  
  // Calculate pagination for filtered results
  const effectiveTotalElements = filteredRows.length
  const effectiveTotalPages = Math.max(1, Math.ceil(effectiveTotalElements / size))
  const pageStart = page * size
  const paginatedRows = filteredRows.slice(pageStart, pageStart + size)
  
  // Reset to first page if current page is out of bounds after filtering
  useEffect(() => {
    if (page >= effectiveTotalPages && effectiveTotalPages > 0) {
      onPageChange(0)
    }
  }, [page, effectiveTotalPages, onPageChange])
  
  const handlePrev = () => {
    if (page > 0) onPageChange(page - 1)
  }

  const handleNext = () => {
    if (page < effectiveTotalPages - 1) onPageChange(page + 1)
  }

  return (
    <div className="table-wrapper">
      <div className="table-toolbar">
        {onGlobalFilterChange && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <input
                type="search"
                className="input"
                placeholder="Search all columns (ID, name, status, etc.)..."
                value={globalFilter || ''}
                onChange={(e) => onGlobalFilterChange(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <div style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none'
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
            </div>
            {globalFilter && (
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                {filteredRows.length} result{filteredRows.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        )}
      </div>
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedRows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="empty-cell" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                {globalFilter && filteredRows.length === 0 
                  ? `No results found for "${globalFilter}"`
                  : 'No data'}
              </td>
            </tr>
          )}
          {paginatedRows.map((row) => (
            <tr key={row.id ?? JSON.stringify(row)}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row[col.key], row) : row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button
          type="button"
          className={classNames('btn', 'btn-outline')}
          disabled={page === 0}
          onClick={handlePrev}
        >
          Prev
        </button>
        <span className="pagination-info">
          Page {Math.min(page + 1, effectiveTotalPages)} of {effectiveTotalPages} 
          {effectiveTotalElements > 0 && ` (${effectiveTotalElements} ${effectiveTotalElements === 1 ? 'item' : 'items'})`}
        </span>
        <button
          type="button"
          className={classNames('btn', 'btn-outline')}
          disabled={page >= effectiveTotalPages - 1}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  )
}





