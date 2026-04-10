import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HeartPulse, ShieldAlert, Stethoscope, HeartHandshake, User } from 'lucide-react';
import './Login.css';

export default function Login() {
  const { loginAsRole, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleMockLogin = (role) => {
    try {
      loginAsRole(role);
      navigate(role === 'Patient' ? '/patient-portal' : '/dashboard');
    } catch (error) {
      console.error('Failed to log in', error);
      alert('Login failed. Ensure Firebase config variables are set.');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to log in', error);
      alert('Login failed. Ensure Firebase config variables are set.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card card">
        <div className="login-header">
          <div className="logo-icon-wrapper">
            <HeartPulse className="logo-icon" size={40} />
          </div>
          <h1>HelpHub</h1>
          <p>Hospital Management System</p>
        </div>
        
        <div className="login-body">
          <p className="login-instruction">Please select your role to sign in</p>
          <div className="role-buttons">
            <button className="btn btn-outline role-btn mb-3 d-flex align-items-center justify-content-center" onClick={() => handleMockLogin('Admin')} style={{width: '100%', gap: '8px', marginBottom: '8px'}}>
              <ShieldAlert size={18} /> Login as Admin
            </button>
            <button className="btn btn-primary role-btn mb-3 d-flex align-items-center justify-content-center" onClick={() => handleMockLogin('Doctor')} style={{width: '100%', gap: '8px', marginBottom: '8px'}}>
              <Stethoscope size={18} /> Login as Doctor
            </button>
            <button className="btn btn-outline role-btn d-flex align-items-center justify-content-center" onClick={() => handleMockLogin('Nurse')} style={{width: '100%', gap: '8px', marginBottom: '16px'}}>
              <HeartHandshake size={18} /> Login as Nurse
            </button>
            <button className="btn btn-outline role-btn d-flex align-items-center justify-content-center" onClick={() => handleMockLogin('Patient')} style={{width: '100%', gap: '8px', marginBottom: '16px'}}>
              <User size={18} /> Login as Patient (Eleanor)
            </button>
            
            <div style={{ position: 'relative', textAlign: 'center', margin: '20px 0' }}>
              <span style={{ background: '#fff', padding: '0 10px', color: 'var(--color-muted)', fontSize: '14px', position: 'relative', zIndex: 1 }}>OR</span>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--color-border)', zIndex: 0 }}></div>
            </div>

            <button className="btn btn-outline login-btn" onClick={handleGoogleLogin} style={{width: '100%', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '8px'}}>
              <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
