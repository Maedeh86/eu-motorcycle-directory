import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Layout.css';

export default function Layout() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🏍️</span>
            <span className="logo-text">EU Moto Service</span>
          </Link>

          <nav className="nav">
            <Link to="/" className="nav-link">Find Shops</Link>
            {user && (
              <>
                <Link to="/appointments" className="nav-link">My Appointments</Link>
                <Link to="/service-requests" className="nav-link">My Requests</Link>
                <Link to="/favorites" className="nav-link">Favorites</Link>
              </>
            )}
          </nav>

          <div className="user-section">
            {user ? (
              <div className="user-menu">
                <Link to="/profile" className="user-profile">
                  <div className="avatar">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt={profile.full_name} />
                    ) : (
                      <span>{profile?.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <span className="user-name">{profile?.full_name || user.email}</span>
                </Link>
                <button onClick={handleSignOut} className="btn-secondary">
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/signup" className="btn-primary">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 EU Motorcycle Service Directory. Find trusted repair services across Europe.</p>
        </div>
      </footer>
    </div>
  );
}
