import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { userService } from '../services/authService';
import './Profile.css';

export function ProfilePage() {
  const { auth, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userService.getProfile();
      setProfile(response.data.user);
      setFormData({ name: response.data.user.name, password: '', confirmPassword: '' });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const updatePayload = {
      name: formData.name,
      ...(formData.password && { password: formData.password }),
    };

    try {
      const response = await userService.updateProfile(updatePayload);
      setProfile(response.data.user);
      updateUser(response.data.user);
      setSuccess('Profile updated successfully');
      setFormData({ ...formData, password: '', confirmPassword: '' });
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? 'btn-cancel' : 'btn-edit'}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {!isEditing ? (
          <div className="profile-view">
            <div className="profile-card">
              <div className="profile-section">
                <h3>Personal Information</h3>
                <div className="info-row">
                  <label>Full Name</label>
                  <span>{profile?.name}</span>
                </div>
                <div className="info-row">
                  <label>Email</label>
                  <span>{profile?.email}</span>
                </div>
                <div className="info-row">
                  <label>Username</label>
                  <span>{profile?.username || 'N/A'}</span>
                </div>
              </div>

              <div className="profile-section">
                <h3>Account Information</h3>
                <div className="info-row">
                  <label>Role</label>
                  <span><span className="role-badge">{profile?.role}</span></span>
                </div>
                <div className="info-row">
                  <label>Status</label>
                  <span><span className={`status-badge status-${profile?.status}`}>{profile?.status}</span></span>
                </div>
              </div>

              <div className="profile-section">
                <h3>Audit Information</h3>
                <div className="info-row">
                  <label>Created At</label>
                  <span>{new Date(profile?.createdAt).toLocaleString()}</span>
                </div>
                <div className="info-row">
                  <label>Updated At</label>
                  <span>{new Date(profile?.updatedAt).toLocaleString()}</span>
                </div>
                {profile?.createdBy && (
                  <div className="info-row">
                    <label>Created By</label>
                    <span>{profile.createdBy.name} ({profile.createdBy.email})</span>
                  </div>
                )}
                {profile?.updatedBy && (
                  <div className="info-row">
                    <label>Last Updated By</label>
                    <span>{profile.updatedBy.name} ({profile.updatedBy.email})</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="profile-edit">
            <div className="profile-card">
              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3>Update Profile</h3>

                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email (Cannot be changed)</label>
                    <input
                      type="email"
                      value={profile?.email}
                      disabled
                      style={{ background: '#f5f5f5' }}
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Change Password</h3>
                  <p className="form-note">Leave blank to keep your current password</p>

                  <div className="form-group">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="At least 8 characters"
                    />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-save">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
