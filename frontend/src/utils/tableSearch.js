/**
 * Comprehensive table search utility
 * Searches across all column values including IDs, nested objects, and rendered values
 */

/**
 * Recursively converts any value to a searchable string
 * @param {*} value - The value to convert
 * @returns {string} - String representation for searching
 */
function valueToString(value) {
  if (value === null || value === undefined) {
    return ''
  }
  
  if (typeof value === 'object') {
    // Handle arrays
    if (Array.isArray(value)) {
      return value.map(item => valueToString(item)).join(' ')
    }
    
    // Handle objects - extract all string/number values
    return Object.values(value)
      .map(v => valueToString(v))
      .join(' ')
  }
  
  // Convert to string and normalize
  return String(value).toLowerCase().trim()
}

/**
 * Searches a row across all columns including IDs
 * @param {Object} row - The row object to search
 * @param {Array} columns - Array of column definitions
 * @param {string} searchTerm - The search term (will be lowercased)
 * @returns {boolean} - True if the row matches the search term
 */
export function searchTableRow(row, columns, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return true
  }
  
  const term = searchTerm.toLowerCase().trim()
  
  // Search through all column values
  for (const column of columns) {
    const key = column.key
    
    // Get the raw value from the row
    let rawValue = row[key]
    
    // If column has a render function, we need to get the rendered value
    // For complex renders, we'll search the raw value and try to stringify the rendered result
    if (column.render) {
      try {
        // Try to get rendered value (this might be a React element, so we stringify it)
        const rendered = column.render(rawValue, row)
        if (rendered !== null && rendered !== undefined) {
          // If it's a React element or object, convert to string
          const renderedStr = valueToString(rendered)
          if (renderedStr.includes(term)) {
            return true
          }
        }
      } catch (e) {
        // If render fails, fall back to raw value
      }
    }
    
    // Search the raw value
    const valueStr = valueToString(rawValue)
    if (valueStr.includes(term)) {
      return true
    }
    
    // Also search the key itself (for IDs and other identifiers)
    if (key.toLowerCase().includes(term)) {
      return true
    }
  }
  
  // Search all row properties (including nested ones) as a fallback
  const allValues = valueToString(row)
  if (allValues.includes(term)) {
    return true
  }
  
  return false
}

/**
 * Filters rows based on search term across all columns
 * @param {Array} rows - Array of row objects
 * @param {Array} columns - Array of column definitions
 * @param {string} searchTerm - The search term
 * @returns {Array} - Filtered array of rows
 */
export function filterTableRows(rows, columns, searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    return rows
  }
  
  return rows.filter(row => searchTableRow(row, columns, searchTerm))
}

