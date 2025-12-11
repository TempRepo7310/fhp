"use client";

import React, { useState } from "react";
import {
  Activity,
  Calendar,
  FileText,
  Pill,
  User,
  Bell,
  Video,
  MessageSquare,
  Download,
  Clock,
  Eye,
  MapPin,
  Heart,
  Weight,
  Ruler,
} from "lucide-react";
import Link from "next/link";

/**
 * PatientPortal (Option A)
 * - Modern card-based UI
 * - Responsive
 * - Tabs: Overview / Appointments / History / Prescriptions / Reports / Profile
 * - Uses lucide-react icons
 * - Replace sample data with real API calls as needed
 */

const samplePatient = {
  id: "P12345",
  name: "Patient",
  age: 45,
  gender: "Male",
  bloodGroup: "O+",
  email: "patient@example.com",
  phone: "+1 234 567 8900",
  city: "Lucknow,UP",
  avatarInitials: "JD",
};

const sampleVitals = {
  bp: "120/80",
  hr: "72 bpm",
  temp: "98.6°F",
  weight: "74 kg",
  height: `5'10"`,
  lastUpdated: "2024-03-20 09:30",
};

const sampleAppointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Johnson",
    specialty: "Cardiology",
    date: "2024-03-25",
    time: "10:00 AM",
    status: "Confirmed",
    location: "Cardiology Dept, Room 302",
  },
  {
    id: 2,
    doctor: "Dr. Michael Chen",
    specialty: "General Physician",
    date: "2024-04-05",
    time: "02:30 PM",
    status: "Pending",
    location: "OPD, Room 105",
  },
];

const sampleHistory = [
  {
    id: 1,
    date: "2024-03-15",
    doctor: "Dr. Sarah Johnson",
    diagnosis: "Hypertension - Routine Checkup",
    notes: "BP under control. Continue medication.",
  },
  {
    id: 2,
    date: "2024-02-10",
    doctor: "Dr. Michael Chen",
    diagnosis: "Annual Health Checkup",
    notes: "All vitals normal. Recommended Vitamin D.",
  },
];

const samplePrescriptions = [
  {
    id: 1,
    medication: "Amlodipine",
    dosage: "5mg",
    frequency: "Once daily",
    prescribedBy: "Dr. Sarah Johnson",
    date: "2024-03-15",
    status: "Active",
  },
  {
    id: 2,
    medication: "Vitamin D3",
    dosage: "2000 IU",
    frequency: "Once daily",
    prescribedBy: "Dr. Michael Chen",
    date: "2024-02-10",
    status: "Active",
  },
];

const sampleReports = [
  { id: 1, name: "CBC", date: "2024-03-10", lab: "City Lab", status: "Available" },
  { id: 2, name: "Lipid Profile", date: "2024-03-10", lab: "City Lab", status: "Available" },
];

function statusClasses(status) {
  switch (status) {
    case "Confirmed":
    case "Active":
    case "Available":
      return "bg-green-100 text-green-800";
    case "Pending":
      return "bg-yellow-100 text-yellow-800";
    case "Cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export default function PatientPortal() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg  flex items-center justify-center text-white">
                <img src="/images/logo1.png" alt="Logo" className="" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">Fair Health Price</h1>
                <p className="text-xs text-gray-500">Patient Dashboard</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setShowNotifications((s) => !s)}
                className="p-2 rounded-md hover:bg-gray-100"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5 text-gray-700" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border rounded-lg shadow-md p-3">
                  <p className="font-medium text-sm mb-2">Notifications</p>
                  <div className="text-sm text-gray-600">
                    <p className="py-2 border-b">Appointment with Dr. Sarah confirmed (Mar 25)</p>
                    <p className="py-2 border-b">Lab report CBC available</p>
                    <p className="py-2">New message from clinic</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 bg-white p-2 rounded-md border">
              <div className="text-right">
                <div className="text-sm font-medium">{samplePatient.name}</div>
                <div className="text-xs text-gray-500">ID: {samplePatient.id}</div>
              </div>
              <Link href="/general/patients/login">
                <button className="bg-gray-100 text-gray-700 py-2 px-4 h-10 rounded-full">Logout</button>
                </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[64px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-4 overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: Activity },
              { id: "appointments", label: "Appointments", icon: Calendar },
              { id: "history", label: "History", icon: FileText },
              { id: "prescriptions", label: "Prescriptions", icon: Pill },
              { id: "reports", label: "Reports", icon: FileText },
              { id: "profile", label: "Profile", icon: User },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 py-3 px-2 border-b-2 -mb-[2px] ${
                    activeTab === t.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Profile Card */}
              <div className="bg-white rounded-lg border p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center text-xl font-bold">
                    {samplePatient.avatarInitials}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">{samplePatient.name}</h2>
                    <p className="text-sm text-gray-500">{samplePatient.city}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Patient ID</span>
                    <span className="font-medium">{samplePatient.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Age / Gender</span>
                    <span className="font-medium">{samplePatient.age} • {samplePatient.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Blood Group</span>
                    <span className="font-medium">{samplePatient.bloodGroup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Contact</span>
                    <span className="font-medium">{samplePatient.phone}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-md">Edit Profile</button>
                </div>
              </div>

              {/* Middle: Vitals */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Vital Signs</h3>
                    <span className="text-xs text-gray-500">Last updated {sampleVitals.lastUpdated}</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="p-3 bg-red-50 rounded-md">
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-600" />
                        <span>Heart Rate</span>
                      </div>
                      <div className="text-xl font-semibold mt-2">{sampleVitals.hr}</div>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-md">
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-600" />
                        <span>Blood Pressure</span>
                      </div>
                      <div className="text-xl font-semibold mt-2">{sampleVitals.bp}</div>
                    </div>

                    <div className="p-3 bg-orange-50 rounded-md">
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-orange-600" />
                        <span>Temperature</span>
                      </div>
                      <div className="text-xl font-semibold mt-2">{sampleVitals.temp}</div>
                    </div>

                    <div className="p-3 bg-purple-50 rounded-md">
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Weight className="w-4 h-4 text-purple-600" />
                        <span>Weight</span>
                      </div>
                      <div className="text-xl font-semibold mt-2">{sampleVitals.weight}</div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg border p-5 shadow-sm">
                  <h3 className="font-semibold">Quick Actions</h3>
                  <div className="mt-4 space-y-3">
                    <button className="w-full text-left p-3 rounded-md border hover:shadow-sm flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium">Book Appointment</div>
                        <div className="text-xs text-gray-500">Schedule with your doctor</div>
                      </div>
                    </button>

                    <button className="w-full text-left p-3 rounded-md border hover:shadow-sm flex items-center gap-3">
                      <Video className="w-5 h-5 text-green-600" />
                      <div>
                        <div className="text-sm font-medium">Start Video Visit</div>
                        <div className="text-xs text-gray-500">Teleconsultation</div>
                      </div>
                    </button>

                    <button className="w-full text-left p-3 rounded-md border hover:shadow-sm flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-purple-600" />
                      <div>
                        <div className="text-sm font-medium">Message Clinic</div>
                        <div className="text-xs text-gray-500">Ask a question</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointments + Prescriptions Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg border p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Upcoming Appointments</h3>
                  <button className="text-sm text-blue-600">View All</button>
                </div>
                <div className="mt-4 space-y-3">
                  {sampleAppointments.map((apt) => (
                    <div key={apt.id} className="p-3 rounded-md bg-gray-50 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{apt.doctor}</div>
                        <div className="text-xs text-gray-500">{apt.specialty}</div>
                        <div className="text-xs text-gray-500 mt-1 flex items-center gap-3">
                          <Clock className="w-3.5 h-3.5" /> {apt.date} • {apt.time}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                          <MapPin className="w-3.5 h-3.5" /> {apt.location}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(apt.status)}`}>{apt.status}</span>
                        <div className="mt-2 space-x-2">
                          <button className="px-2 py-1 text-sm border rounded-md">Reschedule</button>
                          <button className="px-2 py-1 text-sm border rounded-md text-red-600">Cancel</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg border p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Active Prescriptions</h3>
                  <button className="text-sm text-blue-600">View All</button>
                </div>

                <div className="mt-4 space-y-3">
                  {samplePrescriptions.map((rx) => (
                    <div key={rx.id} className="p-3 rounded-md bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">{rx.medication}</div>
                          <div className="text-xs text-gray-500">{rx.dosage} • {rx.frequency}</div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(rx.status)}`}>{rx.status}</span>
                          <div className="text-xs text-gray-500 mt-1">{rx.prescribedBy}</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button className="px-3 py-1 border rounded-md text-sm flex items-center gap-2">
                          <Download className="w-4 h-4" /> Download
                        </button>
                        <button className="px-3 py-1 border rounded-md text-sm">Refill</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* APPOINTMENTS */}
        {activeTab === "appointments" && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">My Appointments</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Book Appointment
              </button>
            </div>

            <div className="space-y-4">
              {sampleAppointments.map((apt) => (
                <div key={apt.id} className="bg-white border rounded-lg p-4 shadow-sm flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{apt.doctor}</div>
                    <div className="text-xs text-gray-500">{apt.specialty}</div>
                    <div className="text-sm text-gray-700 mt-2">{apt.date} • {apt.time}</div>
                    <div className="text-xs text-gray-500 mt-1">{apt.location}</div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(apt.status)}`}>{apt.status}</span>
                    <div className="mt-3 space-y-2">
                      <button className="px-3 py-1 border rounded-md text-sm">Reschedule</button>
                      <button className="px-3 py-1 border rounded-md text-sm text-red-600">Cancel</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MEDICAL HISTORY */}
        {activeTab === "history" && (
          <section>
            <h2 className="text-xl font-bold mb-4">Medical History</h2>
            <div className="space-y-4">
              {sampleHistory.map((h) => (
                <div key={h.id} className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{h.diagnosis}</div>
                      <div className="text-xs text-gray-500">{h.date} • {h.doctor}</div>
                      <p className="mt-3 text-gray-700">{h.notes}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button className="px-2 py-1 border rounded-md text-sm">Download</button>
                      <button className="px-2 py-1 border rounded-md text-sm">Share</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PRESCRIPTIONS */}
        {activeTab === "prescriptions" && (
          <section>
            <h2 className="text-xl font-bold mb-4">Prescriptions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {samplePrescriptions.map((rx) => (
                <div key={rx.id} className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{rx.medication}</div>
                      <div className="text-xs text-gray-500">{rx.dosage} • {rx.frequency}</div>
                      <div className="text-xs text-gray-500 mt-2">Prescribed by: {rx.prescribedBy}</div>
                    </div>
                    <div className="text-right">
                      <div className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(rx.status)}`}>{rx.status}</div>
                      <div className="text-xs text-gray-500 mt-2">{rx.date}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="px-3 py-1 border rounded-md text-sm flex items-center gap-2"><Download className="w-4 h-4" /> Download</button>
                    <button className="px-3 py-1 border rounded-md text-sm">Refill</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LAB REPORTS */}
        {activeTab === "reports" && (
          <section>
            <h2 className="text-xl font-bold mb-4">Lab Reports</h2>
            <div className="bg-white border rounded-lg p-4 shadow-sm overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs text-gray-500 uppercase">
                  <tr>
                    <th className="py-2 px-3">Test</th>
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Lab</th>
                    <th className="py-2 px-3">Status</th>
                    <th className="py-2 px-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {sampleReports.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 px-3 font-medium">{r.name}</td>
                      <td className="py-3 px-3 text-sm text-gray-600">{r.date}</td>
                      <td className="py-3 px-3 text-sm text-gray-600">{r.lab}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses(r.status)}`}>{r.status}</span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex gap-2">
                          <button className="p-2 border rounded-md" title="View"><Eye className="w-4 h-4" /></button>
                          <button className="p-2 border rounded-md" title="Download"><Download className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PROFILE */}
        {activeTab === "profile" && (
          <section>
            <h2 className="text-xl font-bold mb-4">My Profile</h2>
            <div className="bg-white border rounded-lg p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center text-2xl font-bold mb-3">
                  {samplePatient.avatarInitials}
                </div>
                <h3 className="text-lg font-semibold">{samplePatient.name}</h3>
                <p className="text-sm text-gray-500">Patient ID: {samplePatient.id}</p>
                <div className="mt-4 w-full">
                  <button className="w-full py-2 bg-blue-600 text-white rounded-md">Edit Profile</button>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Email</div>
                    <div className="font-medium">{samplePatient.email}</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Phone</div>
                    <div className="font-medium">{samplePatient.phone}</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Age</div>
                    <div className="font-medium">{samplePatient.age}</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Blood Group</div>
                    <div className="font-medium">{samplePatient.bloodGroup}</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Address</div>
                    <div className="font-medium">{samplePatient.city}</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="text-xs text-gray-500">Emergency Contact</div>
                    <div className="font-medium">+1 234 567 8999</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
