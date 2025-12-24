import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalAdmins: 0,
    totalConges: 0,
    pendingConges: 0,
    recentEmployees: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch employees
      let employeesList = [];
      try {
        const employeesRes = await fetch('http://localhost:5000/Employe');
        const employees = await employeesRes.json();
        employeesList = Array.isArray(employees) ? employees : [];
        if (employees.result && employees.result === "No Employee found") {
          employeesList = [];
        }
      } catch (err) {
        console.error('Error fetching employees:', err);
      }

      // Fetch conges
      let congesList = [];
      try {
        const congesRes = await fetch('http://localhost:5000/Conge');
        const conges = await congesRes.json();
        congesList = Array.isArray(conges) ? conges : [];
        if (conges.result && conges.result === "No conge found") {
          congesList = [];
        }
      } catch (err) {
        console.error('Error fetching conges:', err);
      }

      // Calculate statistics
      const totalEmployees = employeesList.length;
      const totalConges = congesList.length;
      const pendingConges = congesList.filter(conge => 
        conge.status === 'pending' || conge.status === 'Pending' || !conge.status
      ).length;

      // Get recent employees (last 5)
      const recentEmployees = employeesList
        .slice(-5)
        .reverse()
        .map(emp => ({
          name: `${emp.Prenom || ''} ${emp.Nom || ''}`.trim() || 'N/A',
          department: emp.Departement || 'N/A',
          email: emp.Mail || 'N/A'
        }));

      setStats({
        totalEmployees,
        totalAdmins: 0, // You can add an endpoint to fetch admins if needed
        totalConges,
        pendingConges,
        recentEmployees
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      icon: '👥',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      link: '/employee',
      description: 'Active employees'
    },
    {
      title: 'Total Admins',
      value: stats.totalAdmins,
      icon: '👤',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      link: '/addrh',
      description: 'HR Administrators'
    },
    {
      title: 'Total Leave Requests',
      value: stats.totalConges,
      icon: '📋',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      link: '/boite',
      description: 'All requests'
    },
    {
      title: 'Pending Requests',
      value: stats.pendingConges,
      icon: '⏳',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      link: '/boite',
      description: 'Awaiting approval'
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's your overview</p>
      </div>

      <div className="dashboard-cards">
        {cards.map((card, index) => (
          <Link to={card.link} key={index} className="dashboard-card-link">
            <div 
              className="dashboard-card"
              style={{ '--card-gradient': card.color }}
            >
              <div className="card-icon">{card.icon}</div>
              <div className="card-content">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-value">{card.value}</p>
                <p className="card-description">{card.description}</p>
              </div>
              <div className="card-arrow">→</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section recent-employees">
          <div className="section-header">
            <h2>Recent Employees</h2>
            <Link to="/employee" className="view-all-link">View All →</Link>
          </div>
          <div className="section-content">
            {stats.recentEmployees.length > 0 ? (
              <div className="employee-list">
                {stats.recentEmployees.map((employee, index) => (
                  <div key={index} className="employee-item">
                    <div className="employee-avatar">
                      {employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="employee-info">
                      <h4>{employee.name}</h4>
                      <p>{employee.department}</p>
                    </div>
                    <div className="employee-email">{employee.email}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No employees found. <Link to="/addem">Add your first employee</Link></p>
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-section quick-actions">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="section-content">
            <div className="action-buttons">
              <Link to="/addem" className="action-button primary">
                <span className="action-icon">➕</span>
                <span>Add Employee</span>
              </Link>
              <Link to="/addrh" className="action-button secondary">
                <span className="action-icon">👤</span>
                <span>Add Admin</span>
              </Link>
              <Link to="/boite" className="action-button tertiary">
                <span className="action-icon">📬</span>
                <span>View Requests</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

