'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import DuplicateLayout from '@/app/duplicateLayout'

export default function PatientsPage() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchPatients()
  }, [])

  async function fetchPatients() {
    try {
      const res = await fetch('/api/patients')
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (err) {
      setError('Failed to load patients')
    } finally {
      setLoading(false)
    }
  }

  async function handleBlock(id, isBlocked) {
    if (!confirm(isBlocked ? 'Unblock this patient?' : 'Block this patient?')) return
    try {
      const res = await fetch(`/api/patients/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: isBlocked ? 'unblock' : 'block', reason: 'Admin action' })
      })
      if (res.ok) fetchPatients()
    } catch (err) {
      alert('Error updating patient')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this patient?')) return
    try {
      const res = await fetch(`/api/patients/${id}`, { method: 'DELETE' })
      if (res.ok) fetchPatients()
    } catch (err) {
      alert('Error deleting patient')
    }
  }

  const filteredPatients = patients.filter(p =>
    `${p.first_name} ${p.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.hospital_name && p.hospital_name.toLowerCase().includes(searchTerm.toLowerCase()))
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
                    <h2 className='fs-24 fw-bold text-white mb-1'>Patients Management</h2>
                    <p className='text-white-50 mb-0'>Manage and monitor all registered patients</p>
                  </div>
                  <Link href='/general/patients/add' className='btn btn-light px-4 py-2 shadow-sm'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                    </svg>
                    Add Patient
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
                        <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8Zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022ZM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816ZM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>
                      </svg>
                    </div>
                  </div>
                  <div className='flex-grow-1 ms-3'>
                    <h3 className='fs-28 fw-bold mb-0'>{patients.length}</h3>
                    <p className='text-muted mb-0'>Total Patients</p>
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
                    <h3 className='fs-28 fw-bold mb-0'>{patients.filter(p => !p.is_blocked).length}</h3>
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
                    <h3 className='fs-28 fw-bold mb-0'>{patients.filter(p => p.is_blocked).length}</h3>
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
              <p className='text-muted mb-0'>Loading patients...</p>
            </div>
          </div>
        ) : patients.length === 0 ? (
          <div className='card border-0 shadow-sm'>
            <div className='card-body text-center py-5'>
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" className="text-muted mb-3" viewBox="0 0 16 16">
                <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8Zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022ZM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816ZM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>
              </svg>
              <h4 className='fw-bold mb-2'>No Patients Found</h4>
              <p className='text-muted mb-3'>Get started by adding your first patient</p>
              <Link href='/general/patients/add' className='btn btn-primary'>Add Patient</Link>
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
                        placeholder='Search by name, email, or hospital...'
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
                          <th className='border-0 text-muted fw-semibold'>Full Name</th>
                          <th className='border-0 text-muted fw-semibold'>Email</th>
                          <th className='border-0 text-muted fw-semibold'>Phone</th>
                          <th className='border-0 text-muted fw-semibold'>Hospital</th>
                          <th className='border-0 text-muted fw-semibold'>Password</th>
                          <th className='border-0 text-muted fw-semibold'>Status</th>
                          {/* <th className='border-0 text-muted fw-semibold'>Blocked</th> */}
                          <th className='border-0 text-muted fw-semibold text-end'>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPatients.map(p => (
                          <tr key={p.id}>
                            <td className='fw-semibold'>{p.first_name} {p.last_name}</td>
                            <td className='text-muted'>{p.email}</td>
                            <td className='text-muted'>{p.phone || '-'}</td>
                            <td className='text-muted'>{p.hospital_name || '-'}</td>
                            <td><code className='bg-light px-2 py-1 rounded'>{p.generated_password || '-'}</code></td>
                            <td><span className='badge bg-success-subtle text-success px-3 py-2'>{p.status}</span></td>
                            {/* <td>
                              <span className={`badge px-3 py-2 ${p.is_blocked ? 'bg-danger-subtle text-danger' : 'bg-secondary-subtle text-secondary'}`}>
                                {p.is_blocked ? 'Yes' : 'No'}
                              </span>
                            </td> */}
                            <td className='text-end'>
                              <div className='btn-group btn-group-sm' role='group'>
                                <Link href={`/general/patients/${p.id}/edit`} className='btn btn-outline-primary'>
                                  Edit
                                </Link>
                                <button onClick={() => handleDelete(p.id)} className='btn btn-outline-danger'>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredPatients.length === 0 && searchTerm && (
                    <div className='text-center py-4'>
                      <p className='text-muted mb-0'>No patients match your search criteria</p>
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