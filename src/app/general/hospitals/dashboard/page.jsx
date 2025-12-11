"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  Activity,
  Bed,
  Stethoscope,
  Menu,
  X,
  Bell,
  Search,
  User,
  Users2,
  Building2Icon,
  Package,
  Receipt,
} from "lucide-react";
import Link from "next/link";

// Widget components that can be easily added/removed
const StatsCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
    <div className="flex items-end justify-between">
      <div>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        {trend && <p className="text-sm text-green-600 mt-1">↑ {trend}</p>}
      </div>
    </div>
  </div>
);

const RecentActivity = () => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
    <div className="space-y-4">
      {[
        {
          patient: "John Doe",
          action: "Checked in",
          time: "10 mins ago",
          type: "checkin",
        },
        {
          patient: "Jane Smith",
          action: "Lab results ready",
          time: "25 mins ago",
          type: "lab",
        },
        {
          patient: "Mike Johnson",
          action: "Appointment scheduled",
          time: "1 hour ago",
          type: "appointment",
        },
        {
          patient: "Sarah Williams",
          action: "Prescription issued",
          time: "2 hours ago",
          type: "prescription",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between py-2 border-b last:border-b-0"
        >
          <div>
            <p className="font-medium text-gray-900">{item.patient}</p>
            <p className="text-sm text-gray-500">{item.action}</p>
          </div>
          <span className="text-xs text-gray-400">{item.time}</span>
        </div>
      ))}
    </div>
  </div>
);

const UpcomingAppointments = () => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <h3 className="text-lg font-semibold mb-4">Upcoming Appointments</h3>
    <div className="space-y-3">
      {[
        {
          time: "09:00 AM",
          patient: "Emily Brown",
          doctor: "Dr. Smith",
          type: "Consultation",
        },
        {
          time: "10:30 AM",
          patient: "David Lee",
          doctor: "Dr. Johnson",
          type: "Follow-up",
        },
        {
          time: "02:00 PM",
          patient: "Anna Taylor",
          doctor: "Dr. Williams",
          type: "Check-up",
        },
      ].map((apt, idx) => (
        <div key={idx} className="flex items-center p-3 bg-gray-50 rounded-lg">
          <div className="w-16 text-center">
            <p className="text-sm font-semibold text-blue-600">{apt.time}</p>
          </div>
          <div className="flex-1 ml-4">
            <p className="font-medium text-gray-900">{apt.patient}</p>
            <p className="text-sm text-gray-600">
              {apt.doctor} • {apt.type}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const HospitalDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState("dashboard");

  // Easily customizable navigation items
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "patients", label: "Patients", icon: Users },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "departments", label: "Departments", icon: Stethoscope },
    { id: "beds", label: "Bed Management", icon: Bed },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Easily customizable dashboard widgets
  const dashboardStats = [
    {
      title: "Total Patients",
      value: "1,234",
      icon: Users,
      trend: "+12%",
      color: "bg-blue-500",
    },
    {
      title: "Today's Appointments",
      value: "48",
      icon: Calendar,
      trend: "+5%",
      color: "bg-green-500",
    },
    { title: "Available Beds", value: "23", icon: Bed, color: "bg-orange-500" },
    {
      title: "Staff on Duty",
      value: "87",
      icon: Activity,
      trend: "+3%",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } bg-white shadow-lg transition-all duration-300 overflow-hidden`}
      >
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <img src="/images/logo1.png" alt="Logo" className="" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Fair Health Price
              </h1>
              <p className="text-xs text-gray-500">Hospital Management</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeView === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                {sidebarOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients, appointments..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-6 h-6 text-gray-700" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Dr. Admin</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
                <Link href="/general/hospitals/login">
                <button className="bg-gray-100 text-gray-700 py-2 px-4 h-10 rounded-full">Logout</button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main View Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeView === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Dashboard Overview
                </h2>
                <p className="text-gray-600">
                  Welcome back! Here's what's happening today.
                </p>
              </div>

              {/* Stats Grid - Easily customizable */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, idx) => (
                  <StatsCard key={idx} {...stat} />
                ))}
              </div>

              {/* Two Column Layout - Easily customizable */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentActivity />
                <UpcomingAppointments />
              </div>
            </div>
          )}

          {activeView === "patients" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Patients Management
              </h2>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">
                    Patient List
                  </h3>
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    onClick={() => router.push("/general/patients/add")}
                  >
                    + Add Patient
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">Age</th>
                        <th className="p-3">Gender</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="text-sm">
                      {/* EXAMPLE DATA (replace with API later) */}
                      {[
                        {
                          id: 1,
                          name: "John Doe",
                          email: "john@example.com",
                          phone: "9876543210",
                          age: 28,
                          gender: "Male",
                          status: "active",
                        },
                        {
                          id: 2,
                          name: "Priya Sharma",
                          email: "priya@example.com",
                          phone: "9988776655",
                          age: 34,
                          gender: "Female",
                          status: "active",
                        },
                      ].map((p) => (
                        <tr key={p.id} className="border-b last:border-none">
                          <td className="p-3">{p.id}</td>
                          <td className="p-3 font-medium">{p.name}</td>
                          <td className="p-3">{p.email}</td>
                          <td className="p-3">{p.phone}</td>
                          <td className="p-3">{p.age}</td>
                          <td className="p-3">{p.gender}</td>
                          <td className="p-3">
                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                              {p.status}
                            </span>
                          </td>
                          <td className="p-3 flex justify-center gap-2">
                            <button
                              className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                              onClick={() =>
                                router.push(`/general/patients/${p.id}`)
                              }
                            >
                              View
                            </button>
                            <button
                              className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600"
                              onClick={() =>
                                router.push(`/general/patients/${p.id}/edit`)
                              }
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeView === "appointments" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Appointments
              </h2>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">
                    Upcoming Appointments
                  </h3>

                  <button
                    onClick={() => router.push("/general/appointments/add")}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  >
                    + New Appointment
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                        <th className="p-3">ID</th>
                        <th className="p-3">Patient</th>
                        <th className="p-3">Doctor</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Time</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="text-sm">
                      {[
                        {
                          id: 101,
                          patient: "John Doe",
                          doctor: "Dr. Amit Verma",
                          date: "2025-12-12",
                          time: "10:30 AM",
                          status: "Scheduled",
                        },
                        {
                          id: 102,
                          patient: "Priya Sharma",
                          doctor: "Dr. Neha Singh",
                          date: "2025-12-12",
                          time: "02:00 PM",
                          status: "Completed",
                        },
                        {
                          id: 103,
                          patient: "Rahul Mehra",
                          doctor: "Dr. Rohan Gupta",
                          date: "2025-12-13",
                          time: "11:15 AM",
                          status: "Cancelled",
                        },
                      ].map((a) => (
                        <tr key={a.id} className="border-b last:border-none">
                          <td className="p-3">{a.id}</td>
                          <td className="p-3 font-medium">{a.patient}</td>
                          <td className="p-3">{a.doctor}</td>
                          <td className="p-3">{a.date}</td>
                          <td className="p-3">{a.time}</td>
                          <td className="p-3">
                            {a.status === "Scheduled" && (
                              <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                                {a.status}
                              </span>
                            )}
                            {a.status === "Completed" && (
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                {a.status}
                              </span>
                            )}
                            {a.status === "Cancelled" && (
                              <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700">
                                {a.status}
                              </span>
                            )}
                          </td>

                          <td className="p-3 flex justify-center gap-2">
                            <button
                              className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                              onClick={() =>
                                router.push(`/general/appointments/${a.id}`)
                              }
                            >
                              View
                            </button>
                            <button
                              className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600"
                              onClick={() =>
                                router.push(
                                  `/general/appointments/${a.id}/edit`
                                )
                              }
                            >
                              Reschedule
                            </button>
                            <button className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                              Cancel
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Add more views as needed */}
          {!["dashboard", "patients", "appointments"].includes(activeView) && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 capitalize">
                {activeView}
              </h2>

              {/* Dynamic Icon & Description */}
              <div className="bg-white rounded-lg shadow-sm border p-8 mb-6">
                <div className="flex flex-col items-center">
                  {/* Icon Select Based on Page */}
                  {activeView === "doctors" && (
                    <User className="w-16 h-16 text-blue-500 mb-4" />
                  )}
                  {activeView === "staff" && (
                    <Users2 className="w-16 h-16 text-green-500 mb-4" />
                  )}
                  {activeView === "departments" && (
                    <Building2Icon className="w-16 h-16 text-purple-500 mb-4" />
                  )}
                  {activeView === "inventory" && (
                    <Package className="w-16 h-16 text-amber-500 mb-4" />
                  )}
                  {activeView === "billing" && (
                    <Receipt className="w-16 h-16 text-rose-500 mb-4" />
                  )}
                  {/* fallback */}
                  {![
                    "doctors",
                    "staff",
                    "departments",
                    "inventory",
                    "billing",
                  ].includes(activeView) && (
                    <Activity className="w-16 h-16 text-gray-400 mb-4" />
                  )}

                  <p className="text-gray-600">
                    Manage {activeView} information here.
                  </p>
                </div>
              </div>

              {/* Table Layout for Generic Sections */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4 capitalize">
                  {activeView} Overview
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 uppercase text-xs">
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Details</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {[1, 2, 3].map((id) => (
                        <tr key={id} className="border-b last:border-0">
                          <td className="p-3">{id}</td>
                          <td className="p-3 capitalize">
                            {activeView} {id}
                          </td>
                          <td className="p-3 text-gray-500">
                            Sample data for {activeView}
                          </td>

                          <td className="p-3 flex justify-center gap-2">
                            <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                              View
                            </button>
                            <button className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600">
                              Edit
                            </button>
                            <button className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HospitalDashboard;
