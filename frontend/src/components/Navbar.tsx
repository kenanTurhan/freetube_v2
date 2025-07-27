import { Link, useNavigate } from 'react-router-dom';
import './navbar.css'; // 🔥 CSS externe
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          <img
            src="/Youtube_logo.png"
            alt="FreeTube Logo"
            className="logo-img"
          />
        </Link>

            {/* Photo de profil ou bouton "Profil" */}
        {user?.profilePicture ? (
          <img
            src={`http://localhost:3000${user.profilePicture}`}
            alt="Photo de profil"
            onClick={() => navigate('/profile')}
            className="logo-img"
          />
        ) : (
          <button onClick={() => navigate('/profile')} className="navbar-button">
            Profil
          </button>
        )}
      </div>
    </nav>
  );
}
