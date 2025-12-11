'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import DuplicateLayout from '@/app/duplicateLayout'

export default function EditPatientPage() {
  const router = useRouter()
  const params = useParams()
  const patientId = params.id

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    hospital_id: ''
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [hospitals, setHospitals] = useState([])

  useEffect(() => {
    fetchPatient()
    fetchHospitals()
  }, [])

  async function fetchPatient() {
    try {
      const res = await fetch(`/api/patients/${patientId}`)
      const data = await res.json()
      if (res.ok) setForm(data.patient)
      else setError(data.error || 'Failed to load patient')
    } catch (err) {
      setError('Server error')
    } finally {
      setLoading(false)
    }
  }

  async function fetchHospitals() {
    try {
      const res = await fetch('/api/hospitals')
      const data = await res.json()
      setHospitals(data.hospitals || [])
    } catch (err) {
      console.error('Failed to load hospitals')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const res = await fetch(`/api/patients/${patientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (res.ok) {
        setSuccess('Patient updated successfully!')
        router.push('/general/patients') // Redirect after update
      } else {
        setError(data.error || 'Failed to update patient')
      }
    } catch (err) {
      setError('Server error')
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  if (loading) return <div>Loading...</div>

  return (
    <DuplicateLayout>
      <div className='main-content'>
        <h2 className='fs-20 fw-bold mb-4'>Edit Patient</h2>

        {error && <div className='alert alert-danger'>{error}</div>}
        {success && <div className='alert alert-success'>{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className='row'>
            <div className='col-md-6 mb-3'>
              <label>First Name</label>
              <input type='text' name='first_name' className='form-control' value={form.first_name} onChange={handleChange} required />
            </div>
            <div className='col-md-6 mb-3'>
              <label>Last Name</label>
              <input type='text' name='last_name' className='form-control' value={form.last_name} onChange={handleChange} required />
            </div>

            <div className='col-md-6 mb-3'>
              <label>Email</label>
              <input type='email' name='email' className='form-control' value={form.email} onChange={handleChange} required />
            </div>
            <div className='col-md-6 mb-3'>
              <label>Phone</label>
              <input type='text' name='phone' className='form-control' value={form.phone} onChange={handleChange} />
            </div>

            <div className='col-md-4 mb-3'>
              <label>Age</label>
              <input type='number' name='age' className='form-control' value={form.age} onChange={handleChange} />
            </div>
            <div className='col-md-4 mb-3'>
              <label>Gender</label>
              <select name='gender' className='form-control' value={form.gender} onChange={handleChange}>
                <option value=''>Select</option>
                <option value='Male'>Male</option>
                <option value='Female'>Female</option>
                <option value='Other'>Other</option>
              </select>
            </div>
            <div className='col-md-4 mb-3'>
              <label>Hospital</label>
              <select name='hospital_id' className='form-control' value={form.hospital_id} onChange={handleChange} required>
                <option value=''>Select Hospital</option>
                {hospitals.map(h => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>

            <div className='col-md-12 mb-3'>
              <label>Address</label>
              <textarea name='address' className='form-control' value={form.address} onChange={handleChange}></textarea>
            </div>
            <div className='col-md-4 mb-3'>
              <label>City</label>
              <input type='text' name='city' className='form-control' value={form.city} onChange={handleChange} />
            </div>
            <div className='col-md-4 mb-3'>
              <label>State</label>
              <input type='text' name='state' className='form-control' value={form.state} onChange={handleChange} />
            </div>
            <div className='col-md-4 mb-3'>
              <label>Zipcode</label>
              <input type='text' name='zipcode' className='form-control' value={form.zipcode} onChange={handleChange} />
            </div>
            <div className='col-md-6 mb-3'>
              <label>Country</label>
              <input type='text' name='country' className='form-control' value={form.country} onChange={handleChange} />
            </div>

            <div className='col-12'>
              <button type='submit' className='btn btn-primary' disabled={loading}>
                {loading ? 'Updating...' : 'Update Patient'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </DuplicateLayout>
  )
}
