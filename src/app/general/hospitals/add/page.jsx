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
        <div className='row mb-4'>
          <div className='col-12'>
            <h2 className='fs-20 fw-bold'>Add New Hospital</h2>
          </div>
        </div>

        {error && <div className='alert alert-danger'>{error}</div>}

        <div className='row'>
          <div className='col-lg-8'>
            <div className='card'>
              <div className='card-body'>
                <form onSubmit={handleSubmit}>
                  <div className='mb-3'>
                    <label className='form-label'>Hospital Name *</label>
                    <input
                      type='text'
                      className='form-control'
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>Email *</label>
                    <input
                      type='email'
                      className='form-control'
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Phone</label>
                      <input
                        type='tel'
                        className='form-control'
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Beds Count</label>
                      <input
                        type='number'
                        className='form-control'
                        value={formData.beds_count}
                        onChange={(e) => setFormData({ ...formData, beds_count: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>Address</label>
                    <textarea
                      className='form-control'
                      rows='3'
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    ></textarea>
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>City</label>
                      <input
                        type='text'
                        className='form-control'
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>State</label>
                      <input
                        type='text'
                        className='form-control'
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Zipcode</label>
                      <input
                        type='text'
                        className='form-control'
                        value={formData.zipcode}
                        onChange={(e) => setFormData({ ...formData, zipcode: e.target.value })}
                      />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Country</label>
                      <input
                        type='text'
                        className='form-control'
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>License Number</label>
                    <input
                      type='text'
                      className='form-control'
                      value={formData.license_number}
                      onChange={(e) => setFormData({ ...formData, license_number: e.target.value })}
                    />
                  </div>

                  <div className='mb-3'>
                    <button type='submit' disabled={loading} className='btn btn-primary'>
                      {loading ? 'Adding...' : 'Add Hospital'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DuplicateLayout>
  )
}
