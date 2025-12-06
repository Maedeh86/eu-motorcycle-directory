import { useState } from 'react';
import { serviceRequestHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import './ServiceRequestForm.css';

export default function ServiceRequestForm({ shopId, shopName, onClose }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    motorcycle_brand: '',
    motorcycle_model: '',
    motorcycle_year: '',
    service_type: '',
    description: '',
    urgency: 'medium',
    preferred_date: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const requestData = {
      shop_id: shopId,
      user_id: user.id,
      ...formData,
      motorcycle_year: parseInt(formData.motorcycle_year) || null
    };

    const { error: submitError } = await serviceRequestHelpers.createRequest(requestData);

    if (submitError) {
      setError(submitError.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (success) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="success-message">
            <h2>Request Sent Successfully!</h2>
            <p>The shop will be notified via email and will respond to your request soon.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Request Service from {shopName}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="request-form">
          <div className="form-row">
            <div className="form-group">
              <label>Motorcycle Brand *</label>
              <input
                type="text"
                name="motorcycle_brand"
                value={formData.motorcycle_brand}
                onChange={handleChange}
                required
                placeholder="e.g., Honda, Yamaha, BMW"
              />
            </div>

            <div className="form-group">
              <label>Model *</label>
              <input
                type="text"
                name="motorcycle_model"
                value={formData.motorcycle_model}
                onChange={handleChange}
                required
                placeholder="e.g., CBR600RR"
              />
            </div>

            <div className="form-group">
              <label>Year</label>
              <input
                type="number"
                name="motorcycle_year"
                value={formData.motorcycle_year}
                onChange={handleChange}
                placeholder="e.g., 2020"
                min="1900"
                max={new Date().getFullYear() + 1}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Service Type *</label>
            <select
              name="service_type"
              value={formData.service_type}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="General Repair">General Repair</option>
              <option value="Engine Overhaul">Engine Overhaul</option>
              <option value="Tire Service">Tire Service</option>
              <option value="Brake Service">Brake Service</option>
              <option value="Oil Change">Oil Change</option>
              <option value="Electrical">Electrical</option>
              <option value="Suspension">Suspension</option>
              <option value="Custom Work">Custom Work</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Describe the issue or service you need in detail..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Urgency</label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
              >
                <option value="low">Low - Can wait a week or more</option>
                <option value="medium">Medium - Within a few days</option>
                <option value="high">High - Within 24-48 hours</option>
                <option value="emergency">Emergency - ASAP</option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <input
                type="date"
                name="preferred_date"
                value={formData.preferred_date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        </form>

        <div className="info-note">
          Note: The shop will receive an email notification about your request and will contact you via email or phone.
        </div>
      </div>
    </div>
  );
}
