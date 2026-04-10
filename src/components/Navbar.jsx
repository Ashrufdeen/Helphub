import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useReports } from '../contexts/ReportContext';
import { HeartPulse, LogOut, UserCircle, LayoutDashboard, FileText, Bell } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { unreadCount, clearUnread } = useReports();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to logout', error);
      navigate('/login');
    }
  };

  const handleBellClick = () => {
    clearUnread();
    navigate('/reports');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/dashboard" className="navbar-brand">
          <HeartPulse className="navbar-logo" size={28} />
          <span>HelpHub</span>
        </Link>
        
        <div className="navbar-links">
          {(currentUser?.role === 'Admin' || currentUser?.role === 'Doctor') && (
            <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
          )}
          <Link to="/reports" className={`nav-link ${location.pathname === '/reports' ? 'active' : ''}`}>
            <FileText size={18} /> Reports
          </Link>
        </div>

        <div className="navbar-menu">
          <div className="notification-bell" onClick={handleBellClick} style={{ position: 'relative', cursor: 'pointer', marginRight: '16px' }}>
            <Bell size={24} className="text-muted" />
            {unreadCount > 0 && (
              <span className="badge" style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--color-accent)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' }}>
                {unreadCount}
              </span>
            )}
          </div>
          <div className="user-profile">
            <UserCircle size={24} className="user-icon" />
            <span className="user-email">
              {currentUser?.role ? `${currentUser.role} | ` : ''}
              {currentUser?.email || 'Staff Member'}
            </span>
          </div>
          <button className="btn btn-outline logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
