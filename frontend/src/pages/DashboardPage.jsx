import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Dashboard.css';

export function DashboardPage() {
  const { auth } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="welcome-section">
        <h1>Welcome, {auth?.user?.name}!</h1>
        <p className="role-info">Role: <strong>{auth?.user?.role}</strong></p>
      </div>

      <div className="dashboard-grid">
        {auth?.user?.role === 'admin' && (
          <>
            <div className="dashboard-card">
              <div className="card-icon">👥</div>
              <h3>Manage Users</h3>
              <p>Create, edit, and manage all user accounts in the system</p>
              <Link to="/users" className="card-link">Go to Users</Link>
            </div>

            <div className="dashboard-card">
              <div className="card-icon">🛡️</div>
              <h3>Admin Panel</h3>
              <p>Full system access and administrative controls</p>
              <span className="badge">Your Role</span>
            </div>
          </>
        )}

        {auth?.user?.role === 'manager' && (
          <>
            <div className="dashboard-card">
              <div className="card-icon">👥</div>
              <h3>View Users</h3>
              <p>View and manage non-admin user accounts</p>
              <Link to="/users" className="card-link">Go to Users</Link>
            </div>

            <div className="dashboard-card">
              <div className="card-icon">📋</div>
              <h3>Manager Tools</h3>
              <p>Limited administrative capabilities</p>
              <span className="badge">Your Role</span>
            </div>
          </>
        )}

        {auth?.user?.role === 'user' && (
          <div className="dashboard-card">
            <div className="card-icon">👤</div>
            <h3>Your Profile</h3>
            <p>View and update your personal information</p>
            <Link to="/profile" className="card-link">Go to Profile</Link>
          </div>
        )}

        <div className="dashboard-card">
          <div className="card-icon">⚙️</div>
          <h3>My Profile</h3>
          <p>Update your name, password, and account settings</p>
          <Link to="/profile" className="card-link">Edit Profile</Link>
        </div>
      </div>

      {auth?.user?.role === 'user' && (
        <div className="info-box">
          <h3>About Your Account</h3>
          <p>As a regular user, you can only view and update your own profile. You do not have access to other user accounts or administrative features.</p>
        </div>
      )}
    </div>
  );
}
