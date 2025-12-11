"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { FiEye, FiHash } from 'react-icons/fi'
import { useRouter } from 'next/navigation'

const RegisterForm = ({ path }) => {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        if (password !== password2) return setError('Passwords do not match')
        setLoading(true)
        try {
            const [first_name, last_name] = fullName.split(' ', 2)
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, first_name: first_name || '', last_name: last_name || '' })
            })
            const data = await res.json()
            if (!res.ok) {
                setError(data.error || 'Registration failed')
                setLoading(false)
                return
            }
            router.push('/authentication/login/minimal')
        } catch (err) {
            console.error(err)
            setError('Server error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h2 className="fs-20 fw-bolder mb-4">Register</h2>
            <h4 className="fs-13 fw-bold mb-2">Manage all your Fair Health price CRM</h4>
            <p className="fs-12 fw-medium text-muted">Let's get you all setup, so you can verify your personal account and begin setting up your profile.</p>
            <form onSubmit={handleSubmit} className="w-100 mt-4 pt-2">
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="mb-4">
                    <input value={fullName} onChange={(e) => setFullName(e.target.value)} type="text" className="form-control" placeholder="Full Name" required />
                </div>
                <div className="mb-4">
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" placeholder="Email" required />
                </div>
                <div className="mb-4">
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" placeholder="Password" required />
                </div>
                <div className="mb-4">
                    <input value={password2} onChange={(e) => setPassword2(e.target.value)} type="password" className="form-control" placeholder="Password again" required />
                </div>
                <div className="mt-4">
                    <div className="custom-control custom-checkbox mb-2">
                        <input type="checkbox" className="custom-control-input" id="receiveMial" required />
                        <label className="custom-control-label c-pointer text-muted" htmlFor="receiveMial">Yes, I want to receive Fair Health price community emails</label>
                    </div>
                    <div className="custom-control custom-checkbox">
                        <input type="checkbox" className="custom-control-input" id="termsCondition" required />
                        <label className="custom-control-label c-pointer text-muted" htmlFor="termsCondition">I agree to all the <a href="#">Terms &amp; Conditions</a> and <a href="#">Fees</a>.</label>
                    </div>
                </div>
                <div className="mt-5">
                    <button disabled={loading} type="submit" className="btn btn-lg btn-primary w-100">{loading ? 'Creating...' : 'Create Account'}</button>
                </div>
            </form>
            <div className="mt-5 text-muted">
                <span>Already have an account?</span>
                <Link href={path} className="fw-bold"> Login</Link>
            </div>
        </>
    )
}

export default RegisterForm