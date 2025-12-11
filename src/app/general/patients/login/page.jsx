"use client";
import { useState } from "react";
import { FiActivity, FiShield } from "react-icons/fi";

export default function PatientLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/patients/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = data.redirectTo;
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "90vh" }}>
      <div className="card shadow p-4 p-md-5" style={{ width: "100%", maxWidth: "420px", borderRadius: "14px" }}>
        
        {/* Icon */}
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center bg-primary-soft rounded-circle mb-3"
            style={{ width: "70px", height: "70px" }}
          >
            <img src="/images/logo1.png" alt="Logo" className="" />
          </div>
        </div>

        {/* Title */}
        <h2 className="fs-20 fw-bolder mb-3 text-center">
          Patient Portal
        </h2>
        <p className="fs-12 text-muted text-center mb-4">
          Login to access your medical records & appointments.
        </p>

        {/* Error message */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-semibold text-muted">Patient Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="patient@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-muted">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100 btn-lg" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* Security Notice */}
        <div className="alert alert-info d-flex align-items-center mt-4" role="alert">
          <FiShield size={20} className="me-2" />
          <small>Your login is encrypted and secured.</small>
        </div>

      </div>
    </div>
  );
}
