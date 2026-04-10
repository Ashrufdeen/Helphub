import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { usePatients } from '../contexts/PatientContext';
import { useAuth } from '../contexts/AuthContext';
import { useVitals } from '../contexts/VitalsContext';
import { ArrowLeft, User, Activity, Droplets, Calendar, Phone, MapPin, Trash2, MessageSquare } from 'lucide-react';
import VitalsChart from '../components/VitalsChart';
import './PatientProfile.css';

export default function PatientProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, deletePatient } = usePatients();
  const { vitals, getVitalsForPatient } = useVitals();
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState(null);
  
  const patientVitals = getVitalsForPatient(id);
  const latestVitals = patientVitals.length > 0 ? patientVitals[patientVitals.length - 1] : null;

  useEffect(() => {
    const foundPatient = patients.find(p => p.id === id);
    setPatient(foundPatient);
  }, [id, patients]);

  if (!patient) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <main className="container dashboard-main">
          <div className="card padding-xl text-center">
            <h2>Patient Not Found</h2>
            <button className="btn btn-primary mt-4" onClick={() => navigate('/dashboard')}>
              Return to Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <main className="container patient-profile-main">
        <div className="profile-header-actions">
          <button className="btn btn-outline btn-back" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={18} /> Back to Dashboard
          </button>
          <div className="profile-actions">
            <button className="btn btn-primary">Edit Medical Record</button>
            <button className="btn btn-outline" style={{borderColor: 'var(--color-accent)', color: 'var(--color-accent)'}}>Discharge</button>
            {currentUser?.role === 'Admin' && (
              <button 
                className="btn btn-outline" 
                style={{borderColor: '#dc2626', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px'}}
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this patient?")) {
                    deletePatient(patient.id);
                    navigate('/dashboard');
                  }
                }}
              >
                <Trash2 size={16} /> Delete
              </button>
            )}
          </div>
        </div>

        <div className="profile-grid">
          {/* Patient Identity Card */}
          <div className="card profile-overview-card">
            <div className="profile-avatar">
              <User size={48} color="white" />
            </div>
            <h1 className="profile-name">{patient.name}</h1>
            <p className="profile-id">ID: {patient.id}</p>
            <span className={`status-badge profile-status status-${patient.status.toLowerCase().replace(' ', '-')}`}>
              {patient.status}
            </span>

            <div className="profile-quick-stats">
              <div className="quick-stat">
                <span className="stat-label">Age</span>
                <span className="stat-value">{patient.age}</span>
              </div>
              <div className="quick-stat">
                <span className="stat-label">Blood</span>
                <span className="stat-value blood-group">{patient.bloodGroup}</span>
              </div>
            </div>
          </div>

          {/* Patient Details Cards */}
          <div className="profile-details-column">
            <div className="card details-card">
              <h3 className="card-title">Admission Details</h3>
              <ul className="details-list">
                <li>
                  <div className="detail-icon"><MapPin size={18} /></div>
                  <div className="detail-text">
                    <span className="detail-label">Current Ward</span>
                    <span className="detail-value">{patient.ward}</span>
                  </div>
                </li>
                <li>
                  <div className="detail-icon"><Calendar size={18} /></div>
                  <div className="detail-text">
                    <span className="detail-label">Admission Date</span>
                    <span className="detail-value">{patient.admissionDate}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card details-card medical-vitals">
              <h3 className="card-title">Patient Vitals History</h3>
              <VitalsChart data={patientVitals} />
              
              {latestVitals && (
                <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                    <Activity size={16} /> Latest Reading ({(new Date(latestVitals.timestamp)).toLocaleString()})
                  </h4>
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '12px' }}>
                    <div style={{ padding: '4px 8px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 600 }}>
                      HR: {latestVitals.heartRate} bpm
                    </div>
                    <div style={{ padding: '4px 8px', backgroundColor: '#e0f2fe', color: '#0284c7', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 600 }}>
                      O2: {latestVitals.oxygenLevel}%
                    </div>
                  </div>
                  {latestVitals.notes && (
                    <div style={{ fontSize: '0.9rem' }}>
                      <strong>Patient Note:</strong> "{latestVitals.notes}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
