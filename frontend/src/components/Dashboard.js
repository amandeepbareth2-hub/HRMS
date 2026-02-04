import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI } from '../services/api';

function Dashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeNav, setActiveNav] = useState('dashboard');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getSummary();
      setDashboardData(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 80) return { bg: '#d4edda', text: '#155724' };
    if (percentage >= 60) return { bg: '#fff3cd', text: '#856404' };
    return { bg: '#f8d7da', text: '#721c24' };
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
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#2d3748',
      margin: 0
    },
    refreshButton: {
      padding: '10px 20px',
      background: 'white',
      border: '1px solid #cbd5e0',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      color: '#4a5568',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    dateCard: {
      background: 'white',
      padding: '20px 24px',
      borderRadius: '8px',
      marginBottom: '32px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0'
    },
    dateText: {
      fontSize: '18px',
      fontWeight: '600',
      margin: 0,
      color: '#2d3748'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '24px',
      marginBottom: '32px'
    },
    statCard: {
      background: 'white',
      padding: '28px 24px',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      border: '1px solid #e2e8f0',
      position: 'relative',
      overflow: 'hidden'
    },
    statCardBg: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: '100px',
      height: '100px',
      opacity: 0.05,
      fontSize: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    statNumber: {
      fontSize: '36px',
      fontWeight: '700',
      marginBottom: '8px',
      lineHeight: 1,
      position: 'relative',
      zIndex: 1
    },
    statLabel: {
      fontSize: '14px',
      color: '#718096',
      fontWeight: '500',
      position: 'relative',
      zIndex: 1
    },
    card: {
      background: 'white',
      borderRadius: '8px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      marginBottom: '32px',
      border: '1px solid #e2e8f0'
    },
    cardHeader: {
      marginBottom: '24px',
      paddingBottom: '16px',
      borderBottom: '1px solid #e2e8f0'
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#2d3748',
      margin: 0
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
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
    actionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px'
    },
    actionButton: {
      padding: '14px 20px',
      background: '#667eea',
      border: 'none',
      borderRadius: '6px',
      color: 'white',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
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
    },
    error: {
      background: '#fff5f5',
      border: '1px solid #feb2b2',
      borderRadius: '6px',
      padding: '16px',
      color: '#c53030',
      marginBottom: '24px'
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
        <div style={styles.loaderText}>Loading Dashboard...</div>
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
          
          .stat-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
          }
          
          .action-button:hover {
            background: #5568d3;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
          }
          
          .refresh-button:hover {
            background: #f7fafc;
            border-color: #a0aec0;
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
        {error && (
          <div style={styles.error}>{error}</div>
        )}

        {!dashboardData ? (
          <div style={styles.error}>No dashboard data available</div>
        ) : (
          <>
            <div style={styles.header}>
              <h2 style={styles.title}>Dashboard Overview</h2>
              <button style={styles.refreshButton} className="refresh-button" onClick={fetchDashboardData}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/>
                  <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/>
                </svg>
                Refresh
              </button>
            </div>
            
            <div style={styles.dateCard}>
              <h3 style={styles.dateText}>
                {new Date(dashboardData.today_date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </h3>
            </div>

            <div style={styles.statsGrid}>
              <div style={styles.statCard} className="stat-card">
                <div style={{...styles.statCardBg, color: '#667eea'}}>👥</div>
                <div style={{...styles.statNumber, color: '#667eea'}}>
                  {dashboardData.total_employees}
                </div>
                <div style={styles.statLabel}>Total Employees</div>
              </div>
              
              <div style={styles.statCard} className="stat-card">
                <div style={{...styles.statCardBg, color: '#48bb78'}}>✓</div>
                <div style={{...styles.statNumber, color: '#48bb78'}}>
                  {dashboardData.today_present}
                </div>
                <div style={styles.statLabel}>Present Today</div>
              </div>
              
              <div style={styles.statCard} className="stat-card">
                <div style={{...styles.statCardBg, color: '#f56565'}}>✕</div>
                <div style={{...styles.statNumber, color: '#f56565'}}>
                  {dashboardData.today_absent}
                </div>
                <div style={styles.statLabel}>Absent Today</div>
              </div>
              
              <div style={styles.statCard} className="stat-card">
                <div style={{...styles.statCardBg, color: '#4a5568'}}>📋</div>
                <div style={{...styles.statNumber, color: '#4a5568'}}>
                  {dashboardData.total_attendance_records}
                </div>
                <div style={styles.statLabel}>Total Records</div>
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Employee Performance Analytics</h3>
              </div>
              
              {dashboardData.employee_stats.length === 0 ? (
                <div style={styles.emptyState}>
                  <h3 style={styles.emptyStateTitle}>No Performance Data</h3>
                  <p>Start marking attendance to see employee performance analytics</p>
                </div>
              ) : (
                <div style={{overflowX: 'auto'}}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Employee ID</th>
                        <th style={styles.th}>Full Name</th>
                        <th style={styles.th}>Department</th>
                        <th style={styles.th}>Present Days</th>
                        <th style={styles.th}>Total Days</th>
                        <th style={styles.th}>Attendance Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardData.employee_stats.map((employee) => {
                        const colors = getAttendanceColor(employee.attendance_percentage);
                        return (
                          <tr key={employee.employee_id}>
                            <td style={styles.td}>
                              <strong style={{color: '#667eea'}}>{employee.employee_id}</strong>
                            </td>
                            <td style={styles.td}>{employee.full_name}</td>
                            <td style={styles.td}>
                              <span style={{
                                ...styles.badge,
                                background: '#edf2f7',
                                color: '#4a5568'
                              }}>
                                {employee.department}
                              </span>
                            </td>
                            <td style={styles.td}>
                              <span style={{
                                ...styles.badge,
                                background: '#c6f6d5',
                                color: '#22543d'
                              }}>
                                {employee.present_days}
                              </span>
                            </td>
                            <td style={styles.td}>
                              <span style={{
                                ...styles.badge,
                                background: '#e2e8f0',
                                color: '#2d3748'
                              }}>
                                {employee.total_days}
                              </span>
                            </td>
                            <td style={styles.td}>
                              <span style={{
                                ...styles.badge,
                                background: colors.bg,
                                color: colors.text
                              }}>
                                {employee.attendance_percentage}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;