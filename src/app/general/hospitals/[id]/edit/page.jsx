'use client'
import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import DuplicateLayout from '@/app/duplicateLayout'

export default function EditHospitalPage() {
  const router = useRouter()
  const params = useParams()
  const { id } = params

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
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

  // -------------------------
  // Fetch existing hospital
  // -------------------------
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/hospitals/${id}`)
        const data = await res.json()

        if (!res.ok) {
          setError(data.error || 'Failed to load hospital data')
        } else {
          const hospital = data.hospital || data
          setFormData({
            name: hospital.name || '',
            email: hospital.email || '',
            phone: hospital.phone || '',
            address: hospital.address || '',
            city: hospital.city || '',
            state: hospital.state || '',
            zipcode: hospital.zipcode || '',
            country: hospital.country || '',
            license_number: hospital.license_number || '',
            beds_count: hospital.beds_count?.toString() || ''
          })
        }
      } catch (err) {
        console.error(err)
        setError('Server error')
      } finally {
        setFetching(false)
      }
    }

    fetchData()
  }, [id])

  // -------------------------
  // Handle input changes
  // -------------------------
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // -------------------------
  // Handle Submit (Update)
  // -------------------------
  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipcode: formData.zipcode,
        country: formData.country,
        license_number: formData.license_number,
        beds_count: parseInt(formData.beds_count) || 0
      }

      console.log('Sending payload:', payload) // Debug log

      const res = await fetch(`/api/hospitals/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (res.ok) {
        router.push('/general/hospitals')
      } else {
        setError(data.error || 'Failed to update hospital')
      }
    } catch (err) {
      console.error(err)
      setError('Server error')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <DuplicateLayout>
        <div className="main-content">
          <p>Loading...</p>
        </div>
      </DuplicateLayout>
    )
  }

  return (
    <DuplicateLayout>
      <div className='main-content'>
        <div className='row mb-4'>
          <div className='col-12'>
            <h2 className='fs-20 fw-bold'>Edit Hospital</h2>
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
                      name='name'
                      className='form-control'
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>Email *</label>
                    <input
                      type='email'
                      name='email'
                      className='form-control'
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Phone</label>
                      <input
                        type='tel'
                        name='phone'
                        className='form-control'
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Beds Count</label>
                      <input
                        type='number'
                        name='beds_count'
                        className='form-control'
                        value={formData.beds_count}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>Address</label>
                    <textarea
                      name='address'
                      className='form-control'
                      rows='3'
                      value={formData.address}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>City</label>
                      <input
                        type='text'
                        name='city'
                        className='form-control'
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>State</label>
                      <input
                        type='text'
                        name='state'
                        className='form-control'
                        value={formData.state}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Zipcode</label>
                      <input
                        type='text'
                        name='zipcode'
                        className='form-control'
                        value={formData.zipcode}
                        onChange={handleChange}
                      />
                    </div>

                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Country</label>
                      <input
                        type='text'
                        name='country'
                        className='form-control'
                        value={formData.country}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className='mb-3'>
                    <label className='form-label'>License Number</label>
                    <input
                      type='text'
                      name='license_number'
                      className='form-control'
                      value={formData.license_number}
                      onChange={handleChange}
                    />
                  </div>

                  <div className='mb-3'>
                    <button type='submit' disabled={loading} className='btn btn-primary'>
                      {loading ? 'Updating...' : 'Update Hospital'}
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