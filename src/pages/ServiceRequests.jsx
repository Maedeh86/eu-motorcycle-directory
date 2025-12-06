import { useState, useEffect } from 'react';
import { serviceRequestHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import './ServiceRequests.css';

export default function ServiceRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    if (!user) return;

    const { data } = await serviceRequestHelpers.getUserRequests(user.id);
    if (data) setRequests(data);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffa500',
      reviewed: '#2196f3',
      accepted: '#4caf50',
      rejected: '#f44336',
      completed: '#9c27b0',
      cancelled: '#757575'
    };
    return colors[status] || '#999';
  };

  if (loading) return <div className="loading-container">Loading...</div>;

  return (
    <div className="requests-container">
      <h1>My Service Requests</h1>

      {requests.length === 0 ? (
        <div className="empty-state">
          <p>You haven't submitted any service requests yet.</p>
          <a href="/" className="btn-primary">Find a Shop</a>
        </div>
      ) : (
        <div className="requests-list">
          {requests.map(request => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <h3>{request.shop?.name}</h3>
                <span
                  className="status-badge"
                  style={{ background: getStatusColor(request.status) }}
                >
                  {request.status}
                </span>
              </div>

              <div className="request-details">
                <div><strong>Motorcycle:</strong> {request.motorcycle_brand} {request.motorcycle_model} {request.motorcycle_year}</div>
                <div><strong>Service:</strong> {request.service_type}</div>
                <div><strong>Description:</strong> {request.description}</div>
                {request.preferred_date && (
                  <div><strong>Preferred Date:</strong> {new Date(request.preferred_date).toLocaleDateString()}</div>
                )}
                {request.shop_notes && (
                  <div className="shop-notes">
                    <strong>Shop Response:</strong> {request.shop_notes}
                  </div>
                )}
              </div>

              <div className="request-footer">
                <small>Submitted {new Date(request.created_at).toLocaleDateString()}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
