import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!auth) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>User Management System</h1>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/dashboard">Dashboard</Link></li>
          {auth.user.role === 'admin' && (
            <li><Link to="/users">Manage Users</Link></li>
          )}
          {(auth.user.role === 'admin' || auth.user.role === 'manager') && (
            <li><Link to="/users">Users</Link></li>
          )}
          <li><Link to="/profile">My Profile</Link></li>
          <li>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </li>
        </ul>
        <div className="user-info">
          <span>{auth.user.name}</span>
          <span className="role-badge">{auth.user.role}</span>
        </div>
      </div>
    </nav>
  );
}
