'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import DuplicateLayout from '@/app/duplicateLayout'

export default function AddHospitalPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    license_number: '',
    beds_count: ''
  })

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/hospitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          beds_count: parseInt(formData.beds_count) || 0
        })
      })

      const data = await res.json()
      if (res.ok) {
        router.push('/general/hospitals')
      } else {
        setError(data.error || 'Failed to add hospital')
      }
    } catch (err) {
      setError('Server error')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DuplicateLayout>
      <div className='main-content'>
        {/* Header Section */}
        <div className='row mb-4'>
          <div className='col-12'>
            <div className='d-flex align-items-center mb-3'>
              <button 
                onClick={() => router.back()} 
                className='btn btn-light me-3'
                style={{ width: '40px', height: '40px', padding: 0, borderRadius: '8px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
                </svg>
              </button>
              <div>
                <h2 className='fs-24 fw-bold mb-1'>Add New Hospital</h2>
                <p className='text-muted mb-0'>Fill in the details to register a new hospital</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className='alert alert-danger border-0 shadow-sm d-flex align-items-center mb-4' role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2 flex-shrink-0" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
            </svg>
            <div>{error}</div>
          </div>
        )}

        <div className='row'>
          <div className='col-lg-8'>
            <div className='card border-0 shadow-sm'>
              <div className='card-body p-4'>
                <div onSubmit={handleSubmit}>
                  {/* Basic Information Section */}
                  <div className='mb-4'>
                    <h5 className='fw-semibold mb-3 text-primary'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                        <path d="M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3v-3z"/>
                        <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2zm12 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12z"/>
                      </svg>
                      Basic Information
                    </h5>

                    <div className='mb-3'>
                      <label className='form-label fw-semibold'>
                        Hospital Name <span className='text-danger'>*</span>
                      </label>
                      <input
                        type='text'
                        className='form-control form-control-lg'
                        placeholder='Enter hospital name'
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className='mb-3'>
                      <label className='form-label fw-semibold'>
                        Email Address <span className='text-danger'>*</span>
                      </label>
                      <div className='input-group input-group-lg'>
                        <span className='input-group-text bg-light border-end-0'>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
                          </svg>
                        </span>
                        <input
                          type='email'
                          className='form-control border-start-0'
                          placeholder='hospital@example.com'
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <small className='text-muted'>This will be used for hospital login credentials</small>
                    </div>

                    <div className='row'>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>Phone Number</label>
                        <div className='input-group input-group-lg'>
                          <span className='input-group-text bg-light border-end-0'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                              <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"/>
                            </svg>
                          </span>
                          <input
                            type='tel'
                            className='form-control border-start-0'
                            placeholder='+91 98765 43210'
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>Number of Beds</label>
                        <input
                          type='number'
                          className='form-control form-control-lg'
                          placeholder='e.g., 100'
                          value={formData.beds_count}
                          onChange={(e) => setFormData({ ...formData, beds_count: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className='mb-3'>
                      <label className='form-label fw-semibold'>License Number</label>
                      <input
                        type='text'
                        className='form-control form-control-lg'
                        placeholder='Enter medical license number'
                        value={formData.license_number}
                        onChange={(e) => setFormData({ ...formData, license_number: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Location Section */}
                  <div className='mb-4'>
                    <h5 className='fw-semibold mb-3 text-primary'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                      </svg>
                      Location Details
                    </h5>

                    <div className='mb-3'>
                      <label className='form-label fw-semibold'>Street Address</label>
                      <textarea
                        className='form-control'
                        rows='3'
                        placeholder='Enter complete address'
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      ></textarea>
                    </div>

                    <div className='row'>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>City</label>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Enter city'
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        />
                      </div>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>State/Province</label>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Enter state'
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className='row'>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>Zipcode/Postal Code</label>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Enter zipcode'
                          value={formData.zipcode}
                          onChange={(e) => setFormData({ ...formData, zipcode: e.target.value })}
                        />
                      </div>
                      <div className='col-md-6 mb-3'>
                        <label className='form-label fw-semibold'>Country</label>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Enter country'
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className='d-flex gap-3 pt-3 border-top'>
                    <button 
                      type='button'
                      onClick={handleSubmit}
                      disabled={loading} 
                      className='btn btn-primary btn-lg px-4'
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Adding Hospital...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3v-3z"/>
                          </svg>
                          Add Hospital
                        </>
                      )}
                    </button>
                    <button 
                      type='button' 
                      onClick={() => router.back()}
                      className='btn btn-outline-secondary btn-lg px-4'
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div className='col-lg-4'>
            <div className='card border-0 shadow-sm bg-light'>
              <div className='card-body p-4'>
                <h5 className='fw-semibold mb-3'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                  </svg>
                  Important Information
                </h5>
                <ul className='list-unstyled mb-0'>
                  <li className='mb-3 d-flex'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-primary me-2 mt-1 flex-shrink-0" viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                    </svg>
                    <span className='text-muted small'>A unique password will be automatically generated for the hospital</span>
                  </li>
                  <li className='mb-3 d-flex'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-primary me-2 mt-1 flex-shrink-0" viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                    </svg>
                    <span className='text-muted small'>Email address will be used as the login username</span>
                  </li>
                  <li className='mb-3 d-flex'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-primary me-2 mt-1 flex-shrink-0" viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                    </svg>
                    <span className='text-muted small'>All required fields must be filled before submission</span>
                  </li>
                  <li className='d-flex'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-primary me-2 mt-1 flex-shrink-0" viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                    </svg>
                    <span className='text-muted small'>Hospital status will be set to active by default</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DuplicateLayout>
  )
}