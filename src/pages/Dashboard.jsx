import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { usePatients } from '../contexts/PatientContext';
import { useAuth } from '../contexts/AuthContext';
import { Users, Activity, Clock, Search, ChevronRight, UserPlus, Trash2 } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { patients, addPatient, deletePatient } = usePatients();
  const { currentUser } = useAuth();
  const [filteredPatients, setFilteredPatients] = useState(patients);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser && currentUser.role !== 'Admin' && currentUser.role !== 'Doctor') {
      navigate('/patient-portal', { replace: true });
    }
  }, [currentUser, navigate]);

  // Basic search filter
  useEffect(() => {
    const filtered = patients.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.ward.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchTerm, patients]);

  const stats = [
    { label: 'Total Patients', value: patients.length, icon: <Users size={24} />, color: 'var(--color-primary)' },
    { label: 'Critical Condition', value: patients.filter(p => p.status === 'Critical').length, icon: <Activity size={24} />, color: 'var(--color-accent)' },
    { label: 'Recent Admissions', value: 2, icon: <Clock size={24} />, color: 'var(--color-secondary)' },
  ];

  const handleAddPatient = () => {
    const name = prompt("Enter patient name:");
    if (!name) return;
    const ward = prompt("Enter patient ward:") || "General";
    const status = "Stable";
    const newId = `P-${1000 + patients.length + 1}`;
    
    addPatient({
      id: newId,
      name,
      age: 40,
      ward,
      bloodGroup: "Unknown",
      admissionDate: new Date().toISOString().split('T')[0],
      status
    });
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this patient?")) {
      deletePatient(id);
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <main className="container dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Staff Dashboard</h1>
            <p className="text-muted">Welcome back. Here is today's overview.</p>
          </div>
          <div className="header-actions" style={{display: 'flex', gap: '16px', alignItems: 'center'}}>
            <div className="search-bar" style={{margin: 0}}>
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                className="input-base" 
                placeholder="Search patients, wards..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {currentUser?.role === 'Admin' && (
              <button className="btn btn-primary" onClick={handleAddPatient} style={{display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'}}>
                <UserPlus size={18} /> Add Patient
              </button>
            )}
          </div>
        </header>

        <section className="stats-grid">
          {stats.map((stat, idx) => (
            <div className="stat-card card" key={idx}>
              <div className="stat-icon-wrapper" style={{color: stat.color, backgroundColor: `${stat.color}15`}}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="patient-list-section">
          <div className="section-title">
            <h2>Recent Patients</h2>
          </div>
          
          <div className="card table-container">
            <table className="patient-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Ward</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? filteredPatients.map(patient => (
                  <tr key={patient.id} className="patient-row" onClick={() => navigate(`/patient/${patient.id}`)}>
                    <td className="font-mono text-muted">{patient.id}</td>
                    <td className="font-semibold">{patient.name}</td>
                    <td>{patient.ward}</td>
                    <td>
                      <span className={`status-badge status-${patient.status.toLowerCase().replace(' ', '-')}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons" style={{display: 'flex', gap: '8px'}}>
                        <button className="btn-icon">
                          <ChevronRight size={20} />
                        </button>
                        {currentUser?.role === 'Admin' && (
                          <button 
                            className="btn-icon" 
                            onClick={(e) => handleDelete(e, patient.id)}
                            style={{color: 'var(--color-accent)'}}
                            title="Delete Patient"
                          >
                            <Trash2 size={20} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="empty-state">No patients found matching your search.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
