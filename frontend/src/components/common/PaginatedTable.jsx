import classNames from 'classnames'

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
  const totalPages = Math.max(1, Math.ceil((totalElements ?? rows.length) / size))

  const handlePrev = () => {
    if (page > 0) onPageChange(page - 1)
  }

  const handleNext = () => {
    if (page < totalPages - 1) onPageChange(page + 1)
  }

  return (
    <div className="table-wrapper">
      <div className="table-toolbar">
        {onGlobalFilterChange && (
          <input
            type="search"
            className="input"
            placeholder="Search in table..."
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
          />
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
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="empty-cell">
                No data
              </td>
            </tr>
          )}
          {rows.map((row) => (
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
          Page {page + 1} of {totalPages}
        </span>
        <button
          type="button"
          className={classNames('btn', 'btn-outline')}
          disabled={page >= totalPages - 1}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  )
}



