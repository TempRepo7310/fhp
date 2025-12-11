# 🏥 FHP - Complete Navigation & Endpoints Guide

## 📊 1. DASHBOARD
**Main Endpoint:** `/general/dashboards`
**File Location:** `src/app/general/dashboards/page.jsx`
**Features:**
- Dashboard Overview
- Key Metrics & Statistics
- Hospital Summary
- Quick Links

---

## 🏥 2. HOSPITALS
**Main Endpoint:** `/general/hospitals`
**File Location:** `src/app/general/hospitals/page.jsx`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| All Hospitals | `/general/hospitals` | `src/app/general/hospitals/page.jsx` |
| Add Hospital | `/general/hospitals/add` | `src/app/general/hospitals/add/page.jsx` |

**Features:**
- View all hospitals with table (name, email, phone, city, status)
- Add new hospital with form (10 fields)
- Edit hospital details
- Block/Unblock hospital
- Delete hospital
- Soft delete support

**API Endpoints:**
- `GET /api/hospitals` - Get all hospitals
- `POST /api/hospitals` - Create new hospital
- `GET /api/hospitals/[id]` - Get single hospital
- `PATCH /api/hospitals/[id]` - Update/Block/Unblock hospital
- `DELETE /api/hospitals/[id]` - Delete hospital

---

## 📸 3. MEDIA & CERTIFICATIONS
**Main Endpoint:** `/general/media`
**Base File Location:** `src/app/general/media/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Gallery | `/general/media/gallery` | `src/app/general/media/gallery/page.jsx` |
| Certifications | `/general/media/certifications` | `src/app/general/media/certifications/page.jsx` |
| TPA Management | `/general/media/tpa` | `src/app/general/media/tpa/page.jsx` |

**Gallery Page Features:**
- View all hospital galleries
- Add new gallery
- Upload images
- Edit/Delete galleries
- Sample Data: Hospital Building, Operating Theatre, Patient Rooms

**Certifications Page Features:**
- View hospital certifications (ISO, JCI, NABH)
- Add new certification
- Download certificate
- Track expiry dates
- Status indicators (active/expiring)

**TPA Page Features:**
- Third Party Administrator management
- View all TPAs with contact info
- Add/Edit/Delete TPA
- Status management
- Sample Data: Apollo Insurance, ICICI Lombard, Max Bupa

---

## 👨‍⚕️ 4. DOCTORS MANAGEMENT
**Main Endpoint:** `/general/doctors`
**Base File Location:** `src/app/general/doctors/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Manage Doctors | `/general/doctors` | `src/app/general/doctors/page.jsx` |
| Add Doctor | `/general/doctors/add` | `src/app/general/doctors/add/page.jsx` |
| Bulk Upload | `/general/doctors/bulk` | `src/app/general/doctors/bulk/page.jsx` |

**Manage Doctors Page Features:**
- Table view with: Name, Specialization, Experience, License, Status
- Edit doctor details
- Block/Unblock doctor
- Delete doctor
- Sample Data: Dr. Rajesh Kumar (Cardiology), Dr. Priya Singh (Orthopedics), Dr. Amit Verma (Neurology)

**Add Doctor Page Features:**
- Form with: Name, Email, Specialization, License, Qualifications, Experience
- Hospital assignment
- Profile picture upload

**Bulk Upload Page Features:**
- CSV file upload
- Batch import doctors
- Error handling
- Progress tracking

**API Endpoints (To be created):**
- `GET /api/doctors` - Get all doctors
- `POST /api/doctors` - Create doctor
- `PATCH /api/doctors/[id]` - Update doctor
- `DELETE /api/doctors/[id]` - Delete doctor

---

## 💊 5. TREATMENT MANAGEMENT
**Main Endpoint:** `/general/treatment`
**Base File Location:** `src/app/general/treatment/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Treatment Form | `/general/treatment/form` | `src/app/general/treatment/form/page.jsx` |
| Treatments List | `/general/treatment/list` | `src/app/general/treatment/list/page.jsx` |
| Bulk Upload | `/general/treatment/bulk` | `src/app/general/treatment/bulk/page.jsx` |
| Dashboard | `/general/treatment/dashboard` | `src/app/general/treatment/dashboard/page.jsx` |

**Treatment Form Page Features:**
- Create new treatment entry
- Fields: Name, Description, Cost, Duration, Doctor Assignment
- Category selection
- Procedure details

**Treatments List Page Features:**
- Table view of all treatments
- Filter by category
- Sort by cost/duration
- Edit/Delete operations
- Status indicators

**Bulk Upload Page Features:**
- CSV import for multiple treatments
- Field mapping
- Validation
- Success/Error reporting

**Dashboard Page Features:**
- Treatment statistics
- Charts and graphs
- Most performed treatments
- Revenue analysis
- Monthly trends

**API Endpoints (To be created):**
- `GET /api/treatments` - Get all treatments
- `POST /api/treatments` - Create treatment
- `PATCH /api/treatments/[id]` - Update treatment
- `DELETE /api/treatments/[id]` - Delete treatment

---

## 🌍 6. PATIENT WEBSITE
**Main Endpoint:** `/general/patient-website`
**Base File Location:** `src/app/general/patient-website/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Homepage | `/general/patient-website/home` | `src/app/general/patient-website/home/page.jsx` |
| Search Bar | `/general/patient-website/search` | `src/app/general/patient-website/search/page.jsx` |
| Hospital Listing | `/general/patient-website/listings` | `src/app/general/patient-website/listings/page.jsx` |
| Comparison | `/general/patient-website/comparison` | `src/app/general/patient-website/comparison/page.jsx` |

**Homepage Features:**
- Hero section
- Featured hospitals
- Search widget
- Testimonials
- Blog posts

**Search Bar Features:**
- Search by hospital name, location, doctor
- Filter by specialization
- Sort by rating/distance
- Advanced search options

**Hospital Listing Features:**
- Grid/List view toggle
- Hospital cards with details
- Rating and review count
- Bed availability
- Contact information

**Comparison Features:**
- Compare up to 3 hospitals
- Side-by-side comparison
- Pricing comparison
- Facilities comparison
- Doctor comparison

**API Endpoints (To be created):**
- `GET /api/patient-website/hospitals` - Get hospitals for patient view
- `GET /api/patient-website/search` - Search hospitals
- `GET /api/patient-website/compare` - Get comparison data

---

## 💰 7. COST & IMPLANT SYSTEM
**Main Endpoint:** `/general/cost-implant`
**Base File Location:** `src/app/general/cost-implant/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Cost Calculator | `/general/cost-implant/calculator` | `src/app/general/cost-implant/calculator/page.jsx` |
| Implant Master | `/general/cost-implant/implants` | `src/app/general/cost-implant/implants/page.jsx` |
| Comparison | `/general/cost-implant/comparison` | `src/app/general/cost-implant/comparison/page.jsx` |

**Cost Calculator Features:**
- Select treatment type
- Calculate total cost
- Include/Exclude taxes
- Discount application
- Payment plan options
- Export quote

**Implant Master Features:**
- View all available implants
- Implant details: Type, Cost, Supplier, Stock
- Add new implant
- Edit implant details
- Track implant usage
- Expiry date management

**Comparison Features:**
- Compare implant costs
- Supplier comparison
- Quality ratings
- Lead time comparison

**API Endpoints (To be created):**
- `GET /api/treatments/[id]/cost` - Calculate treatment cost
- `GET /api/implants` - Get all implants
- `POST /api/implants` - Create implant
- `PATCH /api/implants/[id]` - Update implant

---

## ⭐ 8. REVIEW SYSTEM
**Main Endpoint:** `/general/reviews`
**Base File Location:** `src/app/general/reviews/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| User Reviews | `/general/reviews/user-reviews` | `src/app/general/reviews/user-reviews/page.jsx` |
| Ratings | `/general/reviews/ratings` | `src/app/general/reviews/ratings/page.jsx` |

**User Reviews Page Features:**
- View all patient reviews
- Review table: Name, Rating, Comment, Date, Status
- Approve/Reject reviews
- Delete reviews
- Reply to reviews
- Filter by hospital/rating

**Ratings Page Features:**
- Average rating display
- Rating distribution chart
- Filter by time period
- Trending reviews
- Review analytics

**API Endpoints (To be created):**
- `GET /api/reviews` - Get all reviews
- `POST /api/reviews` - Create review (patient)
- `PATCH /api/reviews/[id]` - Update review status
- `DELETE /api/reviews/[id]` - Delete review

---

## 🩸 9. BLOOD REQUEST SYSTEM
**Main Endpoint:** `/general/blood-request`
**Base File Location:** `src/app/general/blood-request/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Requests | `/general/blood-request/requests` | `src/app/general/blood-request/requests/page.jsx` |
| Donors | `/general/blood-request/donors` | `src/app/general/blood-request/donors/page.jsx` |

**Requests Page Features:**
- Blood request list: Patient, Type, Quantity, Status, Date
- Create new request
- Track request status
- Match with donors
- Update request status
- History

**Donors Page Features:**
- Donor directory: Name, Blood Type, Location, Availability
- Register new donor
- Edit donor info
- Availability management
- Donation history
- Rating/Review from hospitals

**API Endpoints (To be created):**
- `GET /api/blood-requests` - Get all requests
- `POST /api/blood-requests` - Create request
- `GET /api/blood-donors` - Get all donors
- `POST /api/blood-donors` - Register donor
- `PATCH /api/blood-donors/[id]` - Update donor availability

---

## 📢 10. MARKETING & ADS
**Main Endpoint:** `/general/marketing`
**Base File Location:** `src/app/general/marketing/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Ads Manager | `/general/marketing/ads` | `src/app/general/marketing/ads/page.jsx` |
| Razorpay | `/general/marketing/razorpay` | `src/app/general/marketing/razorpay/page.jsx` |
| Analytics | `/general/marketing/analytics` | `src/app/general/marketing/analytics/page.jsx` |

**Ads Manager Features:**
- Create/Edit ad campaigns
- Ad types: Banner, Social Media, Email, Push Notification
- Scheduling
- Budget management
- Performance tracking
- Status management

**Razorpay Features:**
- Payment gateway integration
- Transaction list
- Refund management
- Settlement status
- Test/Live mode toggle
- API key management

**Analytics Features:**
- Campaign performance
- Click-through rate (CTR)
- Conversion rate
- ROI analysis
- Demographic insights
- Charts and reports

**API Endpoints (To be created):**
- `GET /api/marketing/ads` - Get all ads
- `POST /api/marketing/ads` - Create ad
- `GET /api/marketing/analytics` - Get analytics data
- `POST /api/payments/razorpay` - Create payment

---

## 🛡️ 11. SYSTEM ADMINISTRATION
**Main Endpoint:** `/general/admin`
**Base File Location:** `src/app/general/admin/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Audit Trail | `/general/admin/audit-trail` | `src/app/general/admin/audit-trail/page.jsx` |
| Activity Logs | `/general/admin/activity-logs` | `src/app/general/admin/activity-logs/page.jsx` |
| Error Logs | `/general/admin/error-logs` | `src/app/general/admin/error-logs/page.jsx` |
| System Monitor | `/general/admin/monitoring` | `src/app/general/admin/monitoring/page.jsx` |
| File Management | `/general/admin/files` | `src/app/general/admin/files/page.jsx` |
| Backup | `/general/admin/backup` | `src/app/general/admin/backup/page.jsx` |
| API Keys | `/general/admin/api-keys` | `src/app/general/admin/api-keys/page.jsx` |

**Audit Trail Features:**
- Track all system changes
- Table: User, Action, Entity, Old Value, New Value, Timestamp
- Filter by user/action/date
- Export audit logs
- User-wise activity tracking

**Activity Logs Features:**
- User login/logout history
- Page navigation tracking
- Time spent on each page
- User behavior analytics

**Error Logs Features:**
- System error tracking
- Error types and frequency
- Stack traces
- Error resolution status
- Alert management

**System Monitor Features:**
- Server health status
- CPU/Memory usage
- Database performance
- API response time
- Real-time alerts
- Uptime statistics

**File Management Features:**
- Upload/Download files
- File organization
- Storage quota
- File permissions
- Virus scan (if integrated)
- Backup of files

**Backup Features:**
- Create full backup
- Scheduled backups
- Backup history
- Restore from backup
- Backup storage info
- Restore point management

**API Keys Features:**
- Generate API keys
- API key list with permissions
- Revoke keys
- Rate limiting
- Usage statistics
- Security settings

**API Endpoints:**
- `GET /api/audit-logs` - Get audit logs (Already implemented)
- `POST /api/audit-logs` - Create audit log entry (Already implemented)

---

## ⚙️ 12. SETTINGS
**Main Endpoint:** `/settings` (Separate from /general)
**Base File Location:** `src/app/settings/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| General Settings | `/settings/general` | `src/app/settings/general/page.jsx` |
| SEO Settings | `/settings/seo` | `src/app/settings/seo/page.jsx` |
| Localization | `/settings/localization` | `src/app/settings/localization/page.jsx` |
| Email Settings | `/settings/email` | `src/app/settings/email/page.jsx` |
| Finance Settings | `/settings/finance` | `src/app/settings/finance/page.jsx` |
| Payment Gateways | `/settings/gateways` | `src/app/settings/gateways/page.jsx` |
| Roles & Permissions | `/settings/permissions` | `src/app/settings/permissions/page.jsx` |

**General Settings Features:**
- App name and logo
- System timezone
- Currency selection
- Language preference
- Maintenance mode toggle
- Default templates

**SEO Settings Features:**
- Meta tags configuration
- Open Graph settings
- Google Analytics integration
- Sitemap configuration
- Schema markup settings
- Social media links

**Localization Features:**
- Language support management
- Timezone selection
- Date/Time format
- Currency settings
- RTL language support
- Translation management

**Email Settings Features:**
- SMTP configuration
- Email sender details
- Email templates
- Test email functionality
- Email verification
- Signature management

**Finance Settings Features:**
- Tax rate configuration
- Invoicing settings
- Payment terms
- Bank account information
- Financial year setup
- Discount policies

**Payment Gateways Features:**
- Gateway list with status
- Razorpay configuration
- PayPal setup (if needed)
- Gateway activation/deactivation
- Commission rates
- Settlement details

**Roles & Permissions Features:**
- Role management
- Permission matrix
- Create custom roles
- Assign permissions to roles
- User role assignment
- Access control

**API Endpoints (To be created):**
- `GET /api/settings` - Get all settings
- `PUT /api/settings` - Update settings
- `GET /api/settings/[section]` - Get specific section settings

---

## 🆘 13. HELP CENTER
**Main Endpoint:** `/general/help`
**Base File Location:** `src/app/general/help/`

### Sub-Pages:
| Name | Endpoint | File Location |
|------|----------|----------------|
| Support | `/general/help/support` | `src/app/general/help/support/page.jsx` |
| Knowledge Base | `/general/help/kb` | `src/app/general/help/kb/page.jsx` |
| Documentation | `/general/help/docs` | `src/app/general/help/docs/page.jsx` |

**Support Features:**
- Create support ticket
- Ticket list with status
- Chat with support team
- Ticket priority levels
- Response time tracking
- Rating and feedback

**Knowledge Base Features:**
- FAQ articles
- Search functionality
- Category-wise organization
- Popular articles
- User ratings
- Related articles

**Documentation Features:**
- API documentation
- User guides
- Video tutorials
- Code examples
- Integration guides
- Troubleshooting

**API Endpoints (To be created):**
- `GET /api/support-tickets` - Get tickets
- `POST /api/support-tickets` - Create ticket
- `GET /api/kb-articles` - Get KB articles

---

## 🔐 AUTHENTICATION
**Files:**
- `src/app/authentication/login/page.jsx`
- `src/app/authentication/register/page.jsx`
- `src/app/api/auth/login/route.js`
- `src/app/api/auth/register/route.js`
- `src/app/api/auth/profile/route.js`

**Default Credentials:**
- Email: `admin@duralux.com`
- Password: `123456`
- Role: SuperAdmin

**API Endpoints:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

---

## 📁 DATABASE STRUCTURE

**Database File:** `server/data.json`

**Tables:**
1. **users** - User accounts with roles
2. **roles** - Role definitions (SuperAdmin, Hospital, Doctor)
3. **hospitals** - Hospital information
4. **doctors** - Doctor details (to be fully implemented)
5. **treatments** - Treatment information (to be implemented)
6. **audit_logs** - System audit trail
7. **tokens** - JWT tokens storage
8. **reviews** - Patient reviews (to be implemented)
9. **blood_requests** - Blood donation requests (to be implemented)
10. **blood_donors** - Blood donor registry (to be implemented)

---

## 🚀 SUMMARY

**Total Modules:** 13
**Total Pages:** 43+
**Total API Endpoints:** 20+ (partly implemented)

**Status:**
- ✅ Dashboard, Hospitals, Media, Settings - Fully functional
- ⚠️ Doctors, Treatment - Pages created, APIs pending
- ⏳ Reviews, Blood Request, Marketing, Cost System - Pages created, APIs pending
- 📝 All pages have sample data and UI components ready

---

## 🔗 QUICK LINKS

| Module | Main Endpoint | API |
|--------|---------------|-----|
| Dashboard | `/general/dashboards` | N/A |
| Hospitals | `/general/hospitals` | `/api/hospitals` ✅ |
| Media | `/general/media/gallery` | Pending |
| Doctors | `/general/doctors` | Pending |
| Treatment | `/general/treatment/list` | Pending |
| Reviews | `/general/reviews/user-reviews` | Pending |
| Blood Request | `/general/blood-request/requests` | Pending |
| Marketing | `/general/marketing/ads` | Pending |
| Admin | `/general/admin/audit-trail` | `/api/audit-logs` ✅ |
| Settings | `/settings/general` | Pending |
| Help | `/general/help/support` | Pending |

---

**Last Updated:** December 7, 2025
**Version:** 1.0
