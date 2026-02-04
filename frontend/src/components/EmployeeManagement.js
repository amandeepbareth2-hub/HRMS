import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeAPI } from '../services/api';

function EmployeeManagement() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeNav, setActiveNav] = useState('employees');
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await employeeAPI.create(formData);
      setSuccess('Employee added successfully');
      setError('');
      setFormData({ employee_id: '', full_name: '', email: '', department: '' });
      setShowForm(false);
      fetchEmployees();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add employee');
      setSuccess('');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete employee "${name}"?`)) {
      try {
        await employeeAPI.delete(id);
        setSuccess('Employee deleted successfully');
        setError('');
        fetchEmployees();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to delete employee');
        setSuccess('');
      }
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNavigation = (page) => {
    setActiveNav(page);
    navigate(`/${page === 'employees' ? 'employees' : page}`);
  };

  const getDepartmentColor = (department) => {
    const colors = {
      'HR': { bg: '#e3f2fd', text: '#1565c0' },
      'IT': { bg: '#f3e5f5', text: '#7b1fa2' },
      'Finance': { bg: '#e8f5e8', text: '#2e7d32' },
      'Marketing': { bg: '#fff3e0', text: '#e65100' },
      'Operations': { bg: '#fce4ec', text: '#c2185b' },
      'Sales': { bg: '#e0f2f1', text: '#00695c' }
    };
    return colors[department] || { bg: '#f5f5f5', text: '#666' };
  };

  const styles = {
    navbar: {
      background: "black",
      padding: '0',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    navContainer: {
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 24px'
    },
    navLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '32px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: 'white',
      textDecoration: 'none',
      fontSize: '20px',
      fontWeight: '700'
    },
    logoIcon: {
      width: '40px',
      height: '40px',
      background: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      fontWeight: '700'
    },
    navLinks: {
      display: 'flex',
      gap: '8px',
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    navLink: {
      color: 'rgba(255, 255, 255, 0.9)',
      textDecoration: 'none',
      padding: '20px 20px',
      display: 'block',
      fontSize: '15px',
      fontWeight: '500',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      borderBottom: '3px solid transparent'
    },
    navLinkActive: {
      color: 'white',
      background: 'rgba(255, 255, 255, 0.1)',
      borderBottomColor: 'white'
    },
    navRight: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: 'white'
    },
    userAvatar: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      fontWeight: '600',
      border: '2px solid rgba(255, 255, 255, 0.3)'
    },
    userName: {
      fontSize: '14px',
      fontWeight: '500'
    },
    container: {
      padding: '32px 24px',
      margin: '0 auto',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      background: '#f7fafc',
      minHeight: 'calc(100vh - 64px)'
    },
    card: {
      background: 'white',
      borderRadius: '8px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      paddingBottom: '20px',
      borderBottom: '1px solid #e2e8f0'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#2d3748',
      margin: 0
    },
    button: {
      padding: '10px 20px',
      background: '#667eea',
      border: 'none',
      borderRadius: '6px',
      color: 'white',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    buttonSecondary: {
      background: 'white',
      border: '1px solid #cbd5e0',
      color: '#4a5568'
    },
    buttonDanger: {
      background: '#f56565',
      padding: '8px 16px',
      fontSize: '13px'
    },
    error: {
      background: '#fff5f5',
      border: '1px solid #feb2b2',
      borderRadius: '6px',
      padding: '12px 16px',
      color: '#c53030',
      fontSize: '14px',
      marginBottom: '20px'
    },
    success: {
      background: '#f0fff4',
      border: '1px solid #9ae6b4',
      borderRadius: '6px',
      padding: '12px 16px',
      color: '#22543d',
      fontSize: '14px',
      marginBottom: '20px'
    },
    formSection: {
      background: '#f7fafc',
      padding: '24px',
      borderRadius: '8px',
      marginBottom: '24px',
      border: '1px solid #e2e8f0'
    },
    formTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: '20px'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '16px',
      marginBottom: '16px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#4a5568'
    },
    input: {
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #e2e8f0',
      borderRadius: '6px',
      outline: 'none',
      transition: 'border-color 0.2s ease'
    },
    select: {
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #e2e8f0',
      borderRadius: '6px',
      outline: 'none',
      transition: 'border-color 0.2s ease',
      background: 'white'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px'
    },
    th: {
      textAlign: 'left',
      padding: '12px 16px',
      fontSize: '13px',
      fontWeight: '600',
      color: '#4a5568',
      background: '#f7fafc',
      borderBottom: '2px solid #e2e8f0'
    },
    td: {
      padding: '16px',
      fontSize: '14px',
      color: '#2d3748',
      borderBottom: '1px solid #e2e8f0'
    },
    badge: {
      padding: '6px 12px',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      display: 'inline-block'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#718096'
    },
    emptyStateTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: '12px'
    },
    recordCount: {
      fontSize: '14px',
      color: '#718096',
      marginTop: '20px',
      padding: '12px 16px',
      background: '#f7fafc',
      borderRadius: '6px',
      fontWeight: '500'
    },
    loaderOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(255, 255, 255, 0.95)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999
    },
    loader: {
      width: '60px',
      height: '60px',
      border: '4px solid #e2e8f0',
      borderTop: '4px solid #667eea',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    },
    loaderText: {
      marginTop: '20px',
      fontSize: '16px',
      color: '#4a5568',
      fontWeight: '500'
    }
  };

  if (loading) {
    return (
      <div style={styles.loaderOverlay}>
        <style>
          {`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}
        </style>
        <div style={styles.loader}></div>
        <div style={styles.loaderText}>Loading Employees...</div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      <style>
        {`
          * {
            box-sizing: border-box;
          }
          
          body {
            margin: 0;
            padding: 0;
          }
          
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          
          input:focus, select:focus {
            border-color: #667eea !important;
          }
          
          .btn-primary:hover {
            background: #5568d3 !important;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
          }
          
          .btn-secondary:hover {
            background: #f7fafc !important;
            border-color: #a0aec0 !important;
          }
          
          .btn-danger:hover {
            background: #e53e3e !important;
          }
          
          .nav-link:hover {
            background: rgba(255, 255, 255, 0.15);
          }
          
          tbody tr:hover {
            background: #f7fafc;
          }
        `}
      </style>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <div style={styles.navLeft}>
            <a href="/" style={styles.logo}>
              <span>HRMS Lite</span>
            </a>
            <ul style={styles.navLinks}>
              <li>
                <button
                  style={{
                    ...styles.navLink,
                    ...(activeNav === 'dashboard' ? styles.navLinkActive : {}),
                    background: 'none',
                    border: 'none'
                  }}
                  className="nav-link"
                  onClick={() => handleNavigation('dashboard')}
                >
                  Dashboard
                </button>
              </li>
              <li>
                <button
                  style={{
                    ...styles.navLink,
                    ...(activeNav === 'employees' ? styles.navLinkActive : {}),
                    background: 'none',
                    border: 'none'
                  }}
                  className="nav-link"
                  onClick={() => handleNavigation('employees')}
                >
                  Employees
                </button>
              </li>
              <li>
                <button
                  style={{
                    ...styles.navLink,
                    ...(activeNav === 'attendance' ? styles.navLinkActive : {}),
                    background: 'none',
                    border: 'none'
                  }}
                  className="nav-link"
                  onClick={() => handleNavigation('attendance')}
                >
                  Attendance
                </button>
              </li>
            </ul>
          </div>
          <div style={styles.navRight}>
            <div style={styles.userInfo}>
              <div style={styles.userAvatar}>A</div>
              <span style={styles.userName}>Admin</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.title}>Employee Management</h2>
            <button 
              style={showForm ? {...styles.button, ...styles.buttonSecondary} : styles.button}
              className={showForm ? 'btn-secondary' : 'btn-primary'}
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Cancel' : 'Add Employee'}
            </button>
          </div>

          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}

          {showForm && (
            <div style={styles.formSection}>
              <h4 style={styles.formTitle}>Add New Employee</h4>
              <form onSubmit={handleSubmit}>
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Employee ID</label>
                    <input
                      type="text"
                      name="employee_id"
                      value={formData.employee_id}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="e.g., EMP001"
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Full Name</label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                </div>
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Department</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      style={styles.select}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="HR">HR</option>
                      <option value="IT">IT</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Operations">Operations</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '20px' }}>
                  <button type="submit" style={styles.button} className="btn-primary">
                    Add Employee
                  </button>
                </div>
              </form>
            </div>
          )}

          {employees.length === 0 ? (
            <div style={styles.emptyState}>
              <h3 style={styles.emptyStateTitle}>No Employees Found</h3>
              <p>Start building your team by adding the first employee</p>
              <button 
                style={styles.button}
                className="btn-primary"
                onClick={() => setShowForm(true)}
              >
                Add First Employee
              </button>
            </div>
          ) : (
            <>
              <div style={styles.recordCount}>
                Total Employees: {employees.length}
              </div>
              <div style={{overflowX: 'auto'}}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Employee ID</th>
                      <th style={styles.th}>Full Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Department</th>
                      <th style={styles.th}>Joined Date</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((employee) => {
                      const deptColor = getDepartmentColor(employee.department);
                      return (
                        <tr key={employee.id}>
                          <td style={styles.td}>
                            <strong style={{ color: '#667eea' }}>
                              {employee.employee_id}
                            </strong>
                          </td>
                          <td style={styles.td}>{employee.full_name}</td>
                          <td style={styles.td}>
                            <a 
                              href={`mailto:${employee.email}`}
                              style={{ 
                                color: '#667eea',
                                textDecoration: 'none'
                              }}
                            >
                              {employee.email}
                            </a>
                          </td>
                          <td style={styles.td}>
                            <span style={{
                              ...styles.badge,
                              background: deptColor.bg,
                              color: deptColor.text
                            }}>
                              {employee.department}
                            </span>
                          </td>
                          <td style={styles.td}>
                            {new Date(employee.created_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td style={styles.td}>
                            <button
                              style={{...styles.button, ...styles.buttonDanger}}
                              className="btn-danger"
                              onClick={() => handleDelete(employee.id, employee.full_name)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployeeManagement;