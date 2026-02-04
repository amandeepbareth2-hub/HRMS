import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeAPI, attendanceAPI } from '../services/api';

function AttendanceManagement() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeNav, setActiveNav] = useState('attendance');
  const [filters, setFilters] = useState({
    employeeId: '',
    startDate: '',
    endDate: ''
  });
  const [formData, setFormData] = useState({
    employee: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [employeesRes, attendanceRes] = await Promise.all([
        employeeAPI.getAll(),
        attendanceAPI.getAll(filters)
      ]);
      setEmployees(employeesRes.data);
      setAttendance(attendanceRes.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await attendanceAPI.create(formData);
      setSuccess('Attendance marked successfully');
      setError('');
      setFormData({
        employee: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
      });
      setShowForm(false);
      fetchData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to mark attendance');
      setSuccess('');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const applyFilters = async () => {
    try {
      setLoading(true);
      const response = await attendanceAPI.getAll(filters);
      setAttendance(response.data);
      setError('');
    } catch (err) {
      setError('Failed to filter attendance');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      employeeId: '',
      startDate: '',
      endDate: ''
    });
    fetchData();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getSelectedEmployee = () => {
    return employees.find(emp => emp.id === parseInt(formData.employee));
  };

  const handleNavigation = (page) => {
    setActiveNav(page);
    navigate(`/${page === 'dashboard' ? '' : page}`);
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
    radioGroup: {
      display: 'flex',
      gap: '12px',
      marginTop: '8px'
    },
    radioLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      padding: '10px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s ease'
    },
    radioLabelActive: {
      background: '#667eea',
      borderColor: '#667eea',
      color: 'white'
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
    statusBadgePresent: {
      background: '#c6f6d5',
      color: '#22543d'
    },
    statusBadgeAbsent: {
      background: '#fed7d7',
      color: '#742a2a'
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
    filterSection: {
      background: '#f7fafc',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '24px',
      border: '1px solid #e2e8f0'
    },
    filterTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: '16px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '12px',
      marginTop: '16px'
    },
    selectedEmployeeInfo: {
      background: '#e6fffa',
      padding: '12px 16px',
      borderRadius: '6px',
      marginBottom: '16px',
      border: '1px solid #81e6d9',
      fontSize: '14px',
      color: '#234e52'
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
        <div style={styles.loaderText}>Loading Attendance...</div>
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
            <h2 style={styles.title}>Attendance Management</h2>
            <button 
              style={showForm ? {...styles.button, ...styles.buttonSecondary} : styles.button}
              className={showForm ? 'btn-secondary' : 'btn-primary'}
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Cancel' : 'Mark Attendance'}
            </button>
          </div>

          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}

          {showForm && (
            <div style={styles.formSection}>
              <h4 style={styles.formTitle}>Mark Employee Attendance</h4>
              <form onSubmit={handleSubmit}>
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Select Employee</label>
                    <select
                      name="employee"
                      value={formData.employee}
                      onChange={handleInputChange}
                      style={styles.select}
                      required
                    >
                      <option value="">Choose an employee...</option>
                      {employees.map((employee) => (
                        <option key={employee.id} value={employee.id}>
                          {employee.employee_id} - {employee.full_name} ({employee.department})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      style={styles.input}
                      required
                    />
                  </div>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>Attendance Status</label>
                  <div style={styles.radioGroup}>
                    <label style={{
                      ...styles.radioLabel,
                      ...(formData.status === 'Present' ? styles.radioLabelActive : {})
                    }}>
                      <input
                        type="radio"
                        name="status"
                        value="Present"
                        checked={formData.status === 'Present'}
                        onChange={handleInputChange}
                        style={{ margin: 0 }}
                      />
                      Present
                    </label>
                    <label style={{
                      ...styles.radioLabel,
                      ...(formData.status === 'Absent' ? styles.radioLabelActive : {})
                    }}>
                      <input
                        type="radio"
                        name="status"
                        value="Absent"
                        checked={formData.status === 'Absent'}
                        onChange={handleInputChange}
                        style={{ margin: 0 }}
                      />
                      Absent
                    </label>
                  </div>
                </div>
                
                {getSelectedEmployee() && (
                  <div style={styles.selectedEmployeeInfo}>
                    <strong>Selected Employee:</strong> {getSelectedEmployee().full_name} 
                    <span style={{ marginLeft: '8px' }}>
                      ({getSelectedEmployee().department})
                    </span>
                  </div>
                )}
                
                <div style={{ marginTop: '20px' }}>
                  <button type="submit" style={styles.button} className="btn-primary">
                    Mark Attendance
                  </button>
                </div>
              </form>
            </div>
          )}

          <div style={styles.filterSection}>
            <h4 style={styles.filterTitle}>Filter Attendance Records</h4>
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Employee</label>
                <select
                  name="employeeId"
                  value={filters.employeeId}
                  onChange={handleFilterChange}
                  style={styles.select}
                >
                  <option value="">All Employees</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.employee_id}>
                      {employee.employee_id} - {employee.full_name}
                    </option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleFilterChange}
                  style={styles.input}
                />
              </div>
            </div>
            <div style={styles.buttonGroup}>
              <button 
                style={styles.button}
                className="btn-primary"
                onClick={applyFilters}
              >
                Apply Filters
              </button>
              <button 
                style={{...styles.button, ...styles.buttonSecondary}}
                className="btn-secondary"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>

          {attendance.length === 0 ? (
            <div style={styles.emptyState}>
              <h3 style={styles.emptyStateTitle}>No Attendance Records Found</h3>
              <p>Start tracking attendance by marking the first record or adjust your filters</p>
              <button 
                style={styles.button}
                className="btn-primary"
                onClick={() => setShowForm(true)}
              >
                Mark First Attendance
              </button>
            </div>
          ) : (
            <>
              <div style={styles.recordCount}>
                Showing {attendance.length} attendance record{attendance.length !== 1 ? 's' : ''}
                {(filters.employeeId || filters.startDate || filters.endDate) && (
                  <span style={{ marginLeft: '8px', fontStyle: 'italic' }}>
                    (filtered)
                  </span>
                )}
              </div>
              <div style={{overflowX: 'auto'}}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Employee ID</th>
                      <th style={styles.th}>Employee Name</th>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Marked On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((record) => (
                      <tr key={record.id}>
                        <td style={styles.td}>
                          <strong style={{ color: '#667eea' }}>
                            {record.employee_id}
                          </strong>
                        </td>
                        <td style={styles.td}>{record.employee_name}</td>
                        <td style={styles.td}>
                          <span style={{
                            ...styles.badge,
                            background: '#edf2f7',
                            color: '#4a5568'
                          }}>
                            {formatDate(record.date)}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <span style={{
                            ...styles.badge,
                            ...(record.status === 'Present' ? styles.statusBadgePresent : styles.statusBadgeAbsent)
                          }}>
                            {record.status}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <span style={{ color: '#718096', fontSize: '13px' }}>
                            {formatDate(record.created_at)}
                          </span>
                        </td>
                      </tr>
                    ))}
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

export default AttendanceManagement;