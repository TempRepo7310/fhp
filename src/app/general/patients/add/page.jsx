'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import DuplicateLayout from '@/app/duplicateLayout'
import { useRouter } from 'next/navigation'

export default function AddPatientPage() {
  const router = useRouter()
  const [hospitals, setHospitals] = useState([])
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
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    fetchHospitals()
  }, [])

  async function fetchHospitals() {
    try {
      const res = await fetch('/api/hospitals')
      const data = await res.json()
      setHospitals(data.hospitals || [])
    } catch (err) {
      console.error(err)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (res.ok) {
        setSuccess('Patient added successfully!')
        setForm({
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
         router.push('/general/patients')
      } else {
        setError(data.error || 'Failed to add patient')
      }
    } catch (err) {
      setError('Server error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DuplicateLayout>
      <div className='main-content'>
        <div className='row mb-4'>
          <div className='col-12'>
            <div className='d-flex justify-content-between align-items-center'>
              <h2 className='fs-20 fw-bold'>Add Patient</h2>
              <Link href='/patients' className='btn btn-secondary'>
                Back to Patients
              </Link>
            </div>
          </div>
        </div>

        {error && <div className='alert alert-danger'>{error}</div>}
        {success && <div className='alert alert-success'>{success}</div>}

        <div className='row'>
          <div className='col-12'>
            <div className='card'>
              <div className='card-body'>
                <form onSubmit={handleSubmit}>
                  <div className='row g-3'>
                    <div className='col-md-6'>
                      <label className='form-label'>First Name</label>
                      <input type='text' name='first_name' value={form.first_name} onChange={handleChange} className='form-control' required />
                    </div>
                    <div className='col-md-6'>
                      <label className='form-label'>Last Name</label>
                      <input type='text' name='last_name' value={form.last_name} onChange={handleChange} className='form-control' required />
                    </div>
                    <div className='col-md-6'>
                      <label className='form-label'>Email</label>
                      <input type='email' name='email' value={form.email} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-6'>
                      <label className='form-label'>Phone</label>
                      <input type='text' name='phone' value={form.phone} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>Age</label>
                      <input type='number' name='age' value={form.age} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>Gender</label>
                      <select name='gender' value={form.gender} onChange={handleChange} className='form-select'>
                        <option value=''>Select</option>
                        <option value='Male'>Male</option>
                        <option value='Female'>Female</option>
                        <option value='Other'>Other</option>
                      </select>
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>Hospital</label>
                      <select name='hospital_id' value={form.hospital_id} onChange={handleChange} className='form-select' required>
                        <option value=''>Select Hospital</option>
                        {hospitals.map(h => (
                          <option key={h.id} value={h.id}>{h.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className='col-12'>
                      <label className='form-label'>Address</label>
                      <textarea name='address' value={form.address} onChange={handleChange} className='form-control'></textarea>
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>City</label>
                      <input type='text' name='city' value={form.city} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>State</label>
                      <input type='text' name='state' value={form.state} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-4'>
                      <label className='form-label'>Zipcode</label>
                      <input type='text' name='zipcode' value={form.zipcode} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-md-6'>
                      <label className='form-label'>Country</label>
                      <input type='text' name='country' value={form.country} onChange={handleChange} className='form-control' />
                    </div>
                    <div className='col-12 mt-3'>
                      <button type='submit' className='btn btn-primary' disabled={loading}>
                        {loading ? 'Saving...' : 'Add Patient'}
                      </button>
                    </div>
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
