import { useState, useEffect } from 'react';
import { appointmentHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import './Appointments.css';

export default function Appointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    if (!user) return;

    const { data } = await appointmentHelpers.getUserAppointments(user.id);
    if (data) setAppointments(data);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: '#2196f3',
      confirmed: '#4caf50',
      in_progress: '#ff9800',
      completed: '#9c27b0',
      cancelled: '#757575',
      no_show: '#f44336'
    };
    return colors[status] || '#999';
  };

  if (loading) return <div className="loading-container">Loading...</div>;

  return (
    <div className="appointments-container">
      <h1>My Appointments</h1>

      {appointments.length === 0 ? (
        <div className="empty-state">
          <p>You don't have any appointments scheduled.</p>
          <a href="/" className="btn-primary">Find a Shop</a>
        </div>
      ) : (
        <div className="appointments-list">
          {appointments.map(appointment => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-header">
                <h3>{appointment.shop?.name}</h3>
                <span
                  className="status-badge"
                  style={{ background: getStatusColor(appointment.status) }}
                >
                  {appointment.status.replace('_', ' ')}
                </span>
              </div>

              <div className="appointment-details">
                <div className="detail-row">
                  <span className="icon">📅</span>
                  <strong>Date:</strong>
                  {new Date(appointment.appointment_date).toLocaleDateString()}
                </div>
                <div className="detail-row">
                  <span className="icon">🕐</span>
                  <strong>Time:</strong>
                  {appointment.appointment_time}
                </div>
                <div className="detail-row">
                  <span className="icon">🔧</span>
                  <strong>Service:</strong>
                  {appointment.service_type}
                </div>
                <div className="detail-row">
                  <span className="icon">📍</span>
                  <strong>Location:</strong>
                  {appointment.shop?.address}
                </div>
                <div className="detail-row">
                  <span className="icon">📞</span>
                  <strong>Phone:</strong>
                  {appointment.shop?.phone}
                </div>
                {appointment.notes && (
                  <div className="notes">
                    <strong>Notes:</strong> {appointment.notes}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
