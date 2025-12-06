import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Profile.css';

export default function Profile() {
  const { user, profile, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    phone: profile?.phone || ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { error } = await updateProfile(formData);

    if (error) {
      setMessage('Error updating profile: ' + error.message);
    } else {
      setMessage('Profile updated successfully!');
      setEditing(false);
    }

    setLoading(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>My Profile</h1>

        {message && (
          <div className={message.includes('Error') ? 'error-message' : 'success-message-box'}>
            {message}
          </div>
        )}

        <div className="profile-info">
          <div className="info-row">
            <strong>Email:</strong>
            <span>{user?.email}</span>
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+XX XXX XXX XXXX"
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => setEditing(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="info-row">
                <strong>Full Name:</strong>
                <span>{profile?.full_name || 'Not set'}</span>
              </div>

              <div className="info-row">
                <strong>Phone:</strong>
                <span>{profile?.phone || 'Not set'}</span>
              </div>

              <button onClick={() => setEditing(true)} className="btn-primary">
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
