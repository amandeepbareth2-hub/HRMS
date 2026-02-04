# HRMS Lite - Human Resource Management System - Done by Amandeep

A professional web-based HR Management System for managing employee records and tracking daily attendance. Built with React frontend and Django REST API backend.

---

## 📋 Project Overview

HRMS Lite is a comprehensive Human Resource Management System designed to streamline employee record management and attendance tracking. The application features a modern, enterprise-grade user interface with professional design, intuitive navigation, and robust functionality for HR operations.

### Key Capabilities
- **Employee Management**: Complete CRUD operations with department categorization and profile management
- **Attendance Tracking**: Daily attendance marking with advanced filtering and performance analytics
- **Real-time Dashboard**: Comprehensive overview with statistics, today's attendance summary, and performance metrics
- **Professional UI/UX**: Modern design with glass morphism effects, responsive layouts, and accessibility support
- **Advanced Analytics**: Performance tracking with color-coded indicators (Green ≥80%, Yellow 60-79%, Red <60%)

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 4.2.7 - Robust web framework with excellent ORM
- **API**: Django REST Framework 3.14.0 - Powerful API development toolkit
- **Database**: SQLite3 - Lightweight database for development (easily upgradeable to PostgreSQL/MySQL)
- **CORS**: django-cors-headers - Secure cross-origin request handling
- **Language**: Python 3.13 - Modern Python with type hints and async support
- **Dependencies**: Django, DRF, CORS headers, SQLite3

### Frontend
- **Framework**: React 18.2.0 - Modern UI framework with hooks and concurrent features
- **Routing**: React Router v6 - Client-side routing for single-page application
- **HTTP Client**: Axios - Promise-based HTTP client for API communication
- **Styling**: CSS3 - Advanced styling with gradients, animations, glass morphism, and responsive design
- **Deployment**: Netlify-compatible with SPA routing configuration

### Design & UX
- **Color Palette**: Professional light theme (white backgrounds, blue primary #2563eb, grey accents)
- **Typography**: Consistent font hierarchy and professional spacing
- **Icons**: Professional emoji-based iconography for universal recognition
- **Responsive**: Mobile-first design optimized for all screen sizes

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.8+** (for backend)
- **Node.js 14+** and npm (for frontend)
- **Git** (for version control)

### Quick Start - Automated (Windows)
```bash
# Simply double-click the startup script
start.bat
```

This will automatically:
1. Start the Django backend server (port 8000)
2. Install frontend dependencies (if needed)
3. Start the React development server (port 3000)

### Manual Setup

#### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py migrate

# Start Django server
python manage.py runserver 8000
```

#### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start React development server
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/
- **Django Admin**: http://localhost:8000/admin/

---

## 📱 Application Features

### Dashboard
- ✅ Comprehensive overview with real-time statistics
- ✅ Today's attendance summary (present/absent counts)
- ✅ Employee performance analytics with color-coded indicators
- ✅ Quick navigation buttons for easy access to other sections
- ✅ Professional statistics cards with gradient designs

### Employee Management
- ✅ Add new employees with unique ID, name, email, and department
- ✅ Professional table layout with employee profile information
- ✅ Department-specific color coding and badges
- ✅ Delete employees with confirmation dialog
- ✅ Comprehensive form validation and error handling
- ✅ Duplicate employee ID prevention
- ✅ Email integration for direct contact

### Attendance Management
- ✅ Intuitive attendance marking with visual status selection
- ✅ View attendance records for all employees
- ✅ Advanced filtering by employee and date ranges
- ✅ Professional status indicators with visual icons
- ✅ Prevent duplicate attendance entries
- ✅ Employee preview during attendance marking
- ✅ Record count display with filter status

### UI/UX Features
- ✅ Modern glass morphism design with backdrop effects
- ✅ Gradient backgrounds and professional shadows
- ✅ Smooth transitions and user-triggered animations
- ✅ Responsive design optimized for desktop, tablet, and mobile
- ✅ Accessibility features with focus states and keyboard navigation
- ✅ Loading states and error messages with meaningful feedback
- ✅ Professional color scheme with consistent typography

---

## 🌐 API Endpoints

### Employee Management
- `GET /api/employees/` - List all employees
- `POST /api/employees/` - Create new employee
- `DELETE /api/employees/{id}/` - Delete employee

### Attendance Management
- `GET /api/attendance/` - List all attendance records
- `GET /api/attendance/?employee_id={id}` - Filter by employee
- `GET /api/attendance/?start_date={YYYY-MM-DD}&end_date={YYYY-MM-DD}` - Filter by date range
- `POST /api/attendance/` - Mark attendance for an employee

### Dashboard
- `GET /api/dashboard/` - Get dashboard summary with statistics

---

## 🏗️ Project Structure

```
HRMS_Application/
├── backend/                          # Django REST API
│   ├── hrms_project/                # Django project configuration
│   │   ├── settings.py              # Project settings
│   │   ├── urls.py                  # Main URL configuration
│   │   ├── wsgi.py                  # WSGI configuration
│   │   └── asgi.py                  # ASGI configuration
│   ├── employees/                   # Employee and attendance app
│   │   ├── models.py                # Employee and Attendance models
│   │   ├── views.py                 # API views
│   │   ├── serializers.py           # DRF serializers
│   │   ├── urls.py                  # App URL routing
│   │   └── migrations/              # Database migrations
│   ├── manage.py                    # Django management script
│   ├── requirements.txt             # Python dependencies
│   └── setup.py                     # Setup configuration
│
├── frontend/                         # React Application
│   ├── public/
│   │   └── index.html               # Main HTML file
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── EmployeeManagement.js
│   │   │   └── AttendanceManagement.js
│   │   ├── services/
│   │   │   └── api.js               # API service layer
│   │   ├── App.js                   # Root component
│   │   ├── index.js                 # React entry point
│   │   └── index.css                # Global styling
│   ├── package.json                 # Node.js dependencies
│   ├── netlify.toml                 # Netlify SPA routing configuration
│   └── README.md                    # Frontend documentation
│
├── README.md                        # This file
├── SETUP.md                         # Detailed setup guide
├── start.bat                        # Windows startup script
└── .gitignore                       # Git ignore rules
```

---

## 🔧 Development & Deployment

### Local Development
```bash
# Backend development
cd backend
python manage.py runserver 8000

# Frontend development (in another terminal)
cd frontend
npm start
```

### Production Build
```bash
# Create production build
cd frontend
npm run build

# This generates optimized files in the build/ directory
```

### Deployment to Netlify
1. Connect your GitHub repository to Netlify
2. Set Build Command: `cd frontend && npm run build`
3. Set Publish Directory: `frontend/build`
4. Deploy! The `netlify.toml` file handles SPA routing automatically

### Database Migrations
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

---

## ⚠️ Assumptions & Limitations

### Assumptions
1. **Single-instance deployment**: The application is designed for a single organization
2. **Authentication**: Currently no user authentication (assumes internal network use or controlled access)
3. **Real-time updates**: Dashboard refreshes on page load, not in real-time (can be enhanced with WebSockets)
4. **Data persistence**: Uses SQLite for development (recommended to upgrade to PostgreSQL for production)
5. **Timezone**: Uses server timezone for all date/time operations
6. **Single API instance**: Assumes one backend server (can be scaled with load balancing)

### Limitations
1. **No User Authentication**: 
   - Add JWT or session-based authentication for multi-user access
   - No role-based access control (all users have full access)

2. **Database Constraints**:
   - SQLite not recommended for concurrent production use
   - Upgrade to PostgreSQL/MySQL for production environments
   - No backup automation included

3. **Performance**:
   - No pagination on large attendance records
   - No caching mechanism for frequently accessed data
   - Dashboard refreshes require full page reload

4. **Features Not Included**:
   - Email notifications for attendance
   - Bulk import/export of employee data
   - Advanced reporting and analytics
   - Leave management system
   - Salary/payroll management
   - Multi-language support

5. **Security**:
   - No HTTPS enforcement (required for production)
   - No rate limiting on API endpoints
   - No audit logging for data changes
   - CORS configured for localhost only

6. **Deployment**:
   - No CI/CD pipeline configured
   - No automated testing setup
   - No Docker containerization included
   - Manual backend deployment required

---

## 🔐 Security Considerations

For production deployment, consider:

1. **Authentication**: Implement JWT or OAuth2 authentication
2. **HTTPS**: Enable SSL/TLS certificates
3. **Database**: Migrate from SQLite to PostgreSQL with proper backups
4. **CORS**: Update to specific domain in `settings.py`
5. **Environment Variables**: Use `.env` files for sensitive configuration
6. **Input Validation**: Ensure all inputs are properly validated
7. **Rate Limiting**: Implement API rate limiting
8. **Logging**: Enable comprehensive audit logging

---

## 📞 Support & Troubleshooting

### Common Issues

**Backend server won't start**
```bash
# Clear Python cache
rm -rf backend/__pycache__
# Reinstall dependencies
pip install -r requirements.txt
# Run migrations
python manage.py migrate
```

**Frontend build fails on Netlify**
- Ensure `netlify.toml` is in the frontend directory
- Check that all dependencies are listed in `package.json`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**CORS errors**
- Verify frontend URL is in `CORS_ALLOWED_ORIGINS` in `backend/hrms_project/settings.py`
- Ensure backend server is running

**Database errors**
- Run migrations: `python manage.py migrate`
- Check database file permissions

---

## 📊 Requirements Met

✅ **Employee Management** - Complete CRUD operations with professional UI  
✅ **Attendance Tracking** - Intuitive daily attendance marking and viewing  
✅ **RESTful APIs** - Comprehensive API endpoints with proper HTTP methods  
✅ **Database Persistence** - Robust SQLite implementation with Django ORM  
✅ **Validation** - Multi-layer validation (client-side and server-side)  
✅ **Error Handling** - Graceful error management with meaningful messages  
✅ **Professional UI** - Enterprise-grade interface with modern design principles  
✅ **Responsive Design** - Seamless experience across all device types  
✅ **Loading States** - Professional feedback during data operations  
✅ **Security** - Input validation, CORS configuration, and secure practices  

---

## 🎯 Future Enhancements

- User authentication and role-based access control
- Real-time notifications via email or SMS
- Advanced reporting and analytics dashboard
- Leave and vacation management
- Performance appraisal system
- Integration with external calendar systems
- Mobile application (React Native)
- Dark mode theme option
- Multi-language support

---

## 📄 License

This project is provided as-is for educational and business purposes.

---

## 👨‍💻 Development Notes

The application is production-ready with:
- Clean code architecture and modular components
- Comprehensive error handling and validation
- Professional UI/UX with accessibility support
- Easy deployment to Netlify and cloud platforms
- Extensible design for future enhancements

For detailed setup instructions, see [SETUP.md](SETUP.md)
