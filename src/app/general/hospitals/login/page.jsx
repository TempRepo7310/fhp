"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FiActivity, FiShield } from "react-icons/fi";
import { useRouter } from "next/navigation";

const HospitalLoginForm = ({ registerPath = "/hospital/register" }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/hospitals/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }

      if (data.token) {
        localStorage.setItem("hospital_token", data.token);
      }

      router.push(data.redirectTo || "/hospital/dashboard");
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container d-flex justify-content-center mt-5 pt-5">
      <div className="card p-4 shadow-sm" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center bg-primary-soft rounded-circle mb-3"
            style={{ width: "70px", height: "70px" }}
          >
            <img src="/images/logo1.png" alt="Logo" className="" />
          </div>
        </div>

        <h2 className="fs-20 fw-bolder mb-4 text-center">Hospital Portal</h2>
        <h4 className="fs-13 fw-bold mb-2">Login to Hospital Dashboard</h4>
        <p className="fs-12 fw-medium text-muted">
          Access your hospital management system securely.
        </p>

        <div className="w-100 mt-4 pt-2">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-4">
            <label className="form-label fw-semibold text-muted">Hospital Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="form-control"
              placeholder="hospital@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="form-control"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="d-flex align-items-center justify-content-between">
            <div>
              <input type="checkbox" id="rememberMe" />
              <label htmlFor="rememberMe" className="ms-1 c-pointer">
                Remember Me
              </label>
            </div>

            <Link href="/hospital/reset-password" className="fs-11 text-primary">
              Forget password?
            </Link>
          </div>

          <div className="mt-5">
            <button
              disabled={loading}
              onClick={handleSubmit}
              className="btn btn-lg btn-primary w-100"
            >
              {loading ? "Signing in..." : "Login to Hospital Portal"}
            </button>
          </div>
        </div>

        <div className="w-100 mt-5">
          <div className="alert alert-info d-flex align-items-center" role="alert">
            <FiShield size={20} className="me-2" />
            <small>Secure hospital portal. Your data is encrypted and protected.</small>
          </div>
        </div>

        {/* <div className="mt-4 text-muted text-center">
          <span>New hospital registration?</span>
          <Link href={registerPath} className="fw-bold">
            {" "}
            Register Your Hospital
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default HospitalLoginForm;
