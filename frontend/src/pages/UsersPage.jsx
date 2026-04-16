import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { userService } from '../services/authService';
import './Users.css';

export function UsersPage() {
  const { auth } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const fetchUsers = async (pageNum = 1) => {
    setLoading(true);
    setError('');

    try {
      const response = await userService.list(
        pageNum,
        10,
        search,
        filterRole,
        filterStatus
      );
      setUsers(response.data.items);
      setTotalPages(response.data.pages);
      setPage(pageNum);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, [search, filterRole, filterStatus]);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to deactivate this user?')) {
      return;
    }

    try {
      await userService.delete(userId);
      fetchUsers(page);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const canEditUser = (user) => {
    if (auth.user.role === 'admin') return true;
    if (auth.user.role === 'manager' && user.role !== 'admin') return true;
    return false;
  };

  const canDeleteUser = (user) => {
    return auth.user.role === 'admin' && user.role !== 'admin';
  };

  if (auth.user.role === 'user') {
    return (
      <div className="users-page">
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>You do not have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="page-header">
        <h1>User Management</h1>
        {auth.user.role === 'admin' && (
          <button className="btn-primary" onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? 'Cancel' : '+ Create User'}
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {showCreateForm && auth.user.role === 'admin' && (
        <CreateUserForm
          onSuccess={() => {
            setShowCreateForm(false);
            fetchUsers(page);
          }}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name, email, or username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="filter-select"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="user">User</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : users.length === 0 ? (
        <div className="no-results">No users found</div>
      ) : (
        <>
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="user-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className="role-badge">{user.role}</span></td>
                    <td><span className={`status-badge status-${user.status}`}>{user.status}</span></td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="actions">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="btn-view"
                      >
                        View
                      </button>
                      {canEditUser(user) && (
                        <button className="btn-edit">Edit</button>
                      )}
                      {canDeleteUser(user) && (
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="btn-delete"
                        >
                          Deactivate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              onClick={() => fetchUsers(page - 1)}
              disabled={page === 1}
              className="btn-page"
            >
              Previous
            </button>
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => fetchUsers(page + 1)}
              disabled={page === totalPages}
              className="btn-page"
            >
              Next
            </button>
          </div>
        </>
      )}

      {selectedUser && (
        <UserDetailModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

function CreateUserForm({ onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    role: 'user',
    status: 'active',
    autoGeneratePassword: true,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await userService.create(formData);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h3>Create New User</h3>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Role *</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Status *</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="autoGeneratePassword"
                checked={formData.autoGeneratePassword}
                onChange={handleChange}
              />
              {' '}Auto-generate password
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create User'}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function UserDetailModal({ user, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{user.name}</h2>
          <button onClick={onClose} className="btn-close">×</button>
        </div>

        <div className="modal-body">
          <div className="detail-row">
            <label>Email:</label>
            <span>{user.email}</span>
          </div>
          <div className="detail-row">
            <label>Username:</label>
            <span>{user.username || 'N/A'}</span>
          </div>
          <div className="detail-row">
            <label>Role:</label>
            <span><span className="role-badge">{user.role}</span></span>
          </div>
          <div className="detail-row">
            <label>Status:</label>
            <span><span className={`status-badge status-${user.status}`}>{user.status}</span></span>
          </div>
          <div className="detail-row">
            <label>Created At:</label>
            <span>{new Date(user.createdAt).toLocaleString()}</span>
          </div>
          <div className="detail-row">
            <label>Updated At:</label>
            <span>{new Date(user.updatedAt).toLocaleString()}</span>
          </div>
          {user.createdBy && (
            <div className="detail-row">
              <label>Created By:</label>
              <span>{user.createdBy.name} ({user.createdBy.email})</span>
            </div>
          )}
          {user.updatedBy && (
            <div className="detail-row">
              <label>Updated By:</label>
              <span>{user.updatedBy.name} ({user.updatedBy.email})</span>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
