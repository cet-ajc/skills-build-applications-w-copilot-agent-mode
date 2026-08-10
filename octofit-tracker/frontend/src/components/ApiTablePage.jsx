import { useEffect, useMemo, useState } from 'react'

const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function extractRecords(data, resourceKey) {
  if (Array.isArray(data)) {
    return data
  }

  if (Array.isArray(data?.[resourceKey])) {
    return data[resourceKey]
  }

  const firstArray = Object.values(data ?? {}).find(Array.isArray)
  return Array.isArray(firstArray) ? firstArray : []
}

function formatCellValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (Array.isArray(value)) {
    return value.length ? value.map((entry) => formatCellValue(entry)).join(', ') : '—'
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  return String(value)
}

function toHeading(key) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

function ApiTablePage({ title, description, endpoint, resourceKey, emptyLabel }) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRecords() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${baseUrl}${endpoint}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setRecords(extractRecords(data, resourceKey))
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError(loadError.message || 'Unable to load data.')
          setRecords([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadRecords()

    return () => controller.abort()
  }, [endpoint, resourceKey])

  const columns = useMemo(() => {
    const keys = new Set()
    records.forEach((record) => {
      Object.keys(record ?? {}).forEach((key) => keys.add(key))
    })
    return Array.from(keys)
  }, [records])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
          <div>
            <h2 className="h3 mb-2 text-dark">{title}</h2>
            <p className="text-secondary mb-0">{description}</p>
          </div>
          <span className="badge rounded-pill text-bg-light border px-3 py-2">
            API: <code>{endpoint}</code>
          </span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" aria-hidden="true"></div>
            <p className="text-secondary mt-3 mb-0">Loading {title.toLowerCase()}...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger mb-0" role="alert">
            <strong>Unable to load {title.toLowerCase()}.</strong> {error}
          </div>
        ) : records.length === 0 ? (
          <div className="alert alert-info mb-0" role="alert">
            No {emptyLabel} available.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  {columns.map((column) => (
                    <th scope="col" key={column}>
                      {toHeading(column)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((record, index) => (
                  <tr key={record?._id ?? record?.id ?? `${resourceKey}-${index}`}>
                    {columns.map((column) => (
                      <td key={`${record?._id ?? record?.id ?? index}-${column}`}>{formatCellValue(record?.[column])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default ApiTablePage
