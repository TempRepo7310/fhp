'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import DuplicateLayout from '@/app/duplicateLayout'

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchHospitals()
  }, [])

  async function fetchHospitals() {
    try {
      const res = await fetch('/api/hospitals')
      const data = await res.json()
      setHospitals(data.hospitals || [])
    } catch (err) {
      setError('Failed to load hospitals')
    } finally {
      setLoading(false)
    }
  }

  async function handleBlock(id, isBlocked) {
    if (!confirm(isBlocked ? 'Unblock this hospital?' : 'Block this hospital?')) return
    try {
      const res = await fetch(`/api/hospitals/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: isBlocked ? 'unblock' : 'block', reason: 'Admin action' })
      })
      if (res.ok) {
        fetchHospitals()
      }
    } catch (err) {
      alert('Error updating hospital')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this hospital?')) return
    try {
      const res = await fetch(`/api/hospitals/${id}`, { method: 'DELETE' })
      if (res.ok) fetchHospitals()
    } catch (err) {
      alert('Error deleting hospital')
    }
  }

  const filteredHospitals = hospitals.filter(h =>
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (h.city && h.city.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <DuplicateLayout>
      <div className='main-content'>
        {/* Header Section */}
        <div className='row mb-4'>
          <div className='col-12'>
            <div className='card border-0 shadow-sm' style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <div className='card-body py-4'>
                <div className='d-flex justify-content-between align-items-center'>
                  <div>
                    <h2 className='fs-24 fw-bold text-white mb-1'>Hospitals Management</h2>
                    <p className='text-white-50 mb-0'>Manage and monitor all registered hospitals</p>
                  </div>
                  <Link href='/general/hospitals/add' className='btn btn-light px-4 py-2 shadow-sm'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                    </svg>
                    Add Hospital
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='row mb-4'>
          <div className='col-md-4'>
            <div className='card border-0 shadow-sm'>
              <div className='card-body'>
                <div className='d-flex align-items-center'>
                  <div className='flex-shrink-0'>
                    <div className='bg-primary bg-opacity-10 rounded-3 p-3'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-primary" viewBox="0 0 16 16">
                        <path d="M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3v-3z"/>
                        <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2zm12 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12z"/>
                      </svg>
                    </div>
                  </div>
                  <div className='flex-grow-1 ms-3'>
                    <h3 className='fs-28 fw-bold mb-0'>{hospitals.length}</h3>
                    <p className='text-muted mb-0'>Total Hospitals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='card border-0 shadow-sm'>
              <div className='card-body'>
                <div className='d-flex align-items-center'>
                  <div className='flex-shrink-0'>
                    <div className='bg-success bg-opacity-10 rounded-3 p-3'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-success" viewBox="0 0 16 16">
                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                      </svg>
                    </div>
                  </div>
                  <div className='flex-grow-1 ms-3'>
                    <h3 className='fs-28 fw-bold mb-0'>{hospitals.filter(h => !h.is_blocked).length}</h3>
                    <p className='text-muted mb-0'>Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='card border-0 shadow-sm'>
              <div className='card-body'>
                <div className='d-flex align-items-center'>
                  <div className='flex-shrink-0'>
                    <div className='bg-danger bg-opacity-10 rounded-3 p-3'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-danger" viewBox="0 0 16 16">
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                      </svg>
                    </div>
                  </div>
                  <div className='flex-grow-1 ms-3'>
                    <h3 className='fs-28 fw-bold mb-0'>{hospitals.filter(h => h.is_blocked).length}</h3>
                    <p className='text-muted mb-0'>Blocked</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className='alert alert-danger border-0 shadow-sm d-flex align-items-center' role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
            </svg>
            {error}
          </div>
        )}

        {loading ? (
          <div className='card border-0 shadow-sm'>
            <div className='card-body text-center py-5'>
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className='text-muted mb-0'>Loading hospitals...</p>
            </div>
          </div>
        ) : hospitals.length === 0 ? (
          <div className='card border-0 shadow-sm'>
            <div className='card-body text-center py-5'>
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" className="text-muted mb-3" viewBox="0 0 16 16">
                <path d="M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3v-3z"/>
                <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2zm12 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12z"/>
              </svg>
              <h4 className='fw-bold mb-2'>No Hospitals Found</h4>
              <p className='text-muted mb-3'>Get started by adding your first hospital</p>
              <Link href='/general/hospitals/add' className='btn btn-primary'>Add Hospital</Link>
            </div>
          </div>
        ) : (
          <div className='row'>
            <div className='col-12'>
              <div className='card border-0 shadow-sm'>
                <div className='card-body'>
                  {/* Search Bar */}
                  <div className='mb-4'>
                    <div className='input-group'>
                      <span className='input-group-text bg-white border-end-0'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                        </svg>
                      </span>
                      <input
                        type='text'
                        className='form-control border-start-0'
                        placeholder='Search by name, email, or city...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Table */}
                  <div className='table-responsive'>
                    <table className='table table-hover align-middle'>
                      <thead className='bg-light'>
                        <tr>
                          <th className='border-0 text-muted fw-semibold'>Name</th>
                          <th className='border-0 text-muted fw-semibold'>Email</th>
                          <th className='border-0 text-muted fw-semibold'>Phone</th>
                          <th className='border-0 text-muted fw-semibold'>City</th>
                          <th className='border-0 text-muted fw-semibold'>Password</th>
                          <th className='border-0 text-muted fw-semibold'>Status</th>
                          <th className='border-0 text-muted fw-semibold'>Blocked</th>
                          <th className='border-0 text-muted fw-semibold text-end'>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredHospitals.map(h => (
                          <tr key={h.id}>
                            <td className='fw-semibold'>{h.name}</td>
                            <td className='text-muted'>{h.email}</td>
                            <td className='text-muted'>{h.phone || '-'}</td>
                            <td className='text-muted'>{h.city || '-'}</td>
                            <td><code className='bg-light px-2 py-1 rounded'>{h.generated_password || '-'}</code></td>
                            <td><span className='badge bg-success-subtle text-success px-3 py-2'>{h.status}</span></td>
                            <td>
                              <span className={`badge px-3 py-2 ${h.is_blocked ? 'bg-danger-subtle text-danger' : 'bg-secondary-subtle text-secondary'}`}>
                                {h.is_blocked ? 'Yes' : 'No'}
                              </span>
                            </td>
                            <td className='text-end'>
                              <div className='btn-group btn-group-sm' role='group'>
                                <Link href={`/general/hospitals/${h.id}/edit`} className='btn btn-outline-primary'>
                                  Edit
                                </Link>
                                <button onClick={() => handleBlock(h.id, h.is_blocked)} className='btn btn-outline-secondary'>
                                  {h.is_blocked ? 'Unblock' : 'Block'}
                                </button>
                                <button onClick={() => handleDelete(h.id)} className='btn btn-outline-danger'>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredHospitals.length === 0 && searchTerm && (
                    <div className='text-center py-4'>
                      <p className='text-muted mb-0'>No hospitals match your search criteria</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DuplicateLayout>
  )
}