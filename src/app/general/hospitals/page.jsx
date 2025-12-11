'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import DuplicateLayout from '@/app/duplicateLayout'

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  return (
    <DuplicateLayout>
      <div className='main-content'>
        <div className='row mb-4'>
          <div className='col-12'>
            <div className='d-flex justify-content-between align-items-center'>
              <h2 className='fs-20 fw-bold'>Hospitals Management</h2>
              <Link href='/general/hospitals/add' className='btn btn-primary'>
                + Add Hospital
              </Link>
            </div>
          </div>
        </div>

        {error && <div className='alert alert-danger'>{error}</div>}

        {loading ? (
          <div className='alert alert-info'>Loading hospitals...</div>
        ) : hospitals.length === 0 ? (
          <div className='alert alert-warning'>No hospitals found. <Link href='/general/hospitals/add'>Add one now</Link></div>
        ) : (
          <div className='row'>
            <div className='col-12'>
              <div className='card'>
                <div className='card-body'>
                  <div className='table-responsive'>
                    <table className='table'>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>City</th>
                          <th>Status</th>
                          <th>Blocked</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {hospitals.map(h => (
                          <tr key={h.id}>
                            <td>{h.name}</td>
                            <td>{h.email}</td>
                            <td>{h.phone || '-'}</td>
                            <td>{h.city || '-'}</td>
                            <td><span className='badge bg-success'>{h.status}</span></td>
                            <td><span className={`badge ${h.is_blocked ? 'bg-danger' : 'bg-secondary'}`}>{h.is_blocked ? 'Yes' : 'No'}</span></td>
                            <td>
                              <Link href={`/general/hospitals/${h.id}/edit`} className='btn btn-sm btn-warning me-2'>Edit</Link>
                              <button onClick={() => handleBlock(h.id, h.is_blocked)} className='btn btn-sm btn-info me-2'>
                                {h.is_blocked ? 'Unblock' : 'Block'}
                              </button>
                              <button onClick={() => handleDelete(h.id)} className='btn btn-sm btn-danger'>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DuplicateLayout>
  )
}
