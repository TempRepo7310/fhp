export const menuList = [
  {
    id: 0,
    name: "Dashboard",
    path: "/",

    icon: "feather-airplay",
    dropdownMenu: [],
  },

  // Hospitals Management (SuperAdmin)
  {
    id: 0.5,
    name: "Hospitals",
    path: "#",
    icon: "feather-layers", // MUST include feather-
    dropdownMenu: [
        { id: 1, name: "All Hospitals", path: "/general/hospitals", subdropdownMenu: false },
        { id: 2, name: "Add Hospital", path: "/general/hospitals/add", subdropdownMenu: false },
    ]
},
{
    id: 0.5,
    name: "Patients",
    path: "#",
    icon: "feather-user", // Correct Feather class
    dropdownMenu: [
        { id: 1, name: "All Patients", path: "/general/patients", subdropdownMenu: false },
        { id: 2, name: "Add Patient", path: "/general/patients/add", subdropdownMenu: false },
    ]
},

  // Media / Certifications / TPA
  {
    id: 1,
    name: "Media & Certifications",
    path: "#",
    icon: "feather-award",
    dropdownMenu: [
      {
        id: 1,
        name: "Gallery",
        path: "/general/media/gallery",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Certifications",
        path: "/general/media/certifications",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "TPA",
        path: "/general/media/tpa",
        subdropdownMenu: false,
      },
    ],
  },

  // Doctors
  {
    id: 2,
    name: "Doctors Management",
    path: "#",
    icon: "feather-user",
    dropdownMenu: [
      {
        id: 1,
        name: "Add Doctor",
        path: "/general/doctors/add",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Manage Doctors",
        path: "/general/doctors",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Bulk Upload",
        path: "/general/doctors/bulk",
        subdropdownMenu: false,
      },
    ],
  },

  // Treatment Management
  {
    id: 3,
    name: "Treatment Management",
    path: "#",
    icon: "feather-activity",
    dropdownMenu: [
      {
        id: 1,
        name: "Treatment Form",
        path: "/general/treatment/form",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Treatments List",
        path: "/general/treatment/list",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Bulk Upload",
        path: "/general/treatment/bulk",
        subdropdownMenu: false,
      },
      {
        id: 4,
        name: "Dashboard",
        path: "/general/treatment/dashboard",
        subdropdownMenu: false,
      },
    ],
  },

  // Patient Website
  {
    id: 4,
    name: "Patient Website",
    path: "#",
    icon: "feather-globe",
    dropdownMenu: [
      {
        id: 1,
        name: "Homepage",
        path: "/general/patient-website/home",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Search Bar",
        path: "/general/patient-website/search",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Hospital Listing",
        path: "/general/patient-website/listings",
        subdropdownMenu: false,
      },
      {
        id: 4,
        name: "Comparison",
        path: "/general/patient-website/comparison",
        subdropdownMenu: false,
      },
    ],
  },

  // Cost & Implants
  {
    id: 5,
    name: "Cost & Implant System",
    path: "#",
    icon: "feather-dollar-sign",
    dropdownMenu: [
      {
        id: 1,
        name: "Cost Calculator",
        path: "/general/cost-implant/calculator",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Implant Master",
        path: "/general/cost-implant/implants",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Comparison",
        path: "/general/cost-implant/comparison",
        subdropdownMenu: false,
      },
    ],
  },

  // Reviews
  {
    id: 6,
    name: "Review System",
    path: "#",
    icon: "feather-star",
    dropdownMenu: [
      {
        id: 1,
        name: "User Reviews",
        path: "/general/reviews/user-reviews",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Ratings",
        path: "/general/reviews/ratings",
        subdropdownMenu: false,
      },
    ],
  },

  // Blood Request
  {
    id: 7,
    name: "Blood Request System",
    path: "#",
    icon: "feather-alert-circle",
    dropdownMenu: [
      {
        id: 1,
        name: "Requests",
        path: "/general/blood-request/requests",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Donors",
        path: "/general/blood-request/donors",
        subdropdownMenu: false,
      },
    ],
  },

  // Ads & Marketing
  {
    id: 8,
    name: "Marketing & Ads",
    path: "#",
    icon: "feather-briefcase",
    dropdownMenu: [
      {
        id: 1,
        name: "Ads Manager",
        path: "/general/marketing/ads",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Razorpay",
        path: "/general/marketing/razorpay",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Analytics",
        path: "/general/marketing/analytics",
        subdropdownMenu: false,
      },
    ],
  },

  // System Administration
  {
    id: 9,
    name: "System Administration",
    path: "#",
    icon: "feather-shield",
    dropdownMenu: [
      {
        id: 1,
        name: "Audit Trail",
        path: "/general/admin/audit-trail",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Activity Logs",
        path: "/general/admin/activity-logs",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Error Logs",
        path: "/general/admin/error-logs",
        subdropdownMenu: false,
      },
      {
        id: 4,
        name: "System Monitor",
        path: "/general/admin/monitoring",
        subdropdownMenu: false,
      },
      {
        id: 5,
        name: "File Management",
        path: "/general/admin/files",
        subdropdownMenu: false,
      },
      {
        id: 6,
        name: "Backup",
        path: "/general/admin/backup",
        subdropdownMenu: false,
      },
      {
        id: 7,
        name: "API Keys",
        path: "/general/admin/api-keys",
        subdropdownMenu: false,
      },
    ],
  },

  // Settings
  {
    id: 10,
    name: "Settings",
    path: "#",
    icon: "feather-settings",
    dropdownMenu: [
      {
        id: 1,
        name: "General",
        path: "/settings/general",
        subdropdownMenu: false,
      },
      { id: 2, name: "SEO", path: "/settings/seo", subdropdownMenu: false },
      {
        id: 3,
        name: "Localization",
        path: "/settings/localization",
        subdropdownMenu: false,
      },
      { id: 4, name: "Email", path: "/settings/email", subdropdownMenu: false },
      {
        id: 5,
        name: "Finance",
        path: "/settings/finance",
        subdropdownMenu: false,
      },
      {
        id: 6,
        name: "Gateways",
        path: "/settings/gateways",
        subdropdownMenu: false,
      },
      {
        id: 7,
        name: "Permissions",
        path: "/settings/permissions",
        subdropdownMenu: false,
      },
    ],
  },

  // Help Center
  {
    id: 11,
    name: "Help Center",
    path: "#",
    icon: "feather-life-buoy",
    dropdownMenu: [
      {
        id: 1,
        name: "Support",
        path: "/general/help/support",
        subdropdownMenu: false,
      },
      {
        id: 2,
        name: "Knowledge Base",
        path: "/general/help/kb",
        subdropdownMenu: false,
      },
      {
        id: 3,
        name: "Docs",
        path: "/general/help/docs",
        subdropdownMenu: false,
      },
    ],
  },
];
