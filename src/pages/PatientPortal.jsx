import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVitals } from '../contexts/VitalsContext';
import { usePatients } from '../contexts/PatientContext';
import { useReports } from '../contexts/ReportContext';
import Navbar from '../components/Navbar';
import { Activity, Heart, Wind, MessageSquare, Plus, FileText, UploadCloud, Loader2, ExternalLink } from 'lucide-react';
import './Dashboard.css';

export default function PatientPortal() {
  const { currentUser } = useAuth();
  const { addVitals } = useVitals();
  const { patients } = usePatients();
  const { reports, addReport } = useReports();
  const navigate = useNavigate();

  const [heartRate, setHeartRate] = useState('');
  const [oxygenLevel, setOxygenLevel] = useState('');
  const [notes, setNotes] = useState('');

  // Report Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [reportType, setReportType] = useState('Blood Test');
  const [file, setFile] = useState(null);

  // Cloudinary credentials
  const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'helphub_preset';
  const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'demo';

  // Find current patient data
  const patientData = patients.find(p => p.id === currentUser?.patientId);
  const patientReports = reports.filter(r => r.patientId === currentUser?.patientId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!heartRate || !oxygenLevel) return;

    addVitals({
      id: `V-${Date.now()}`,
      patientId: currentUser.patientId,
      timestamp: new Date().toISOString(),
      heartRate: parseInt(heartRate, 10),
      oxygenLevel: parseInt(oxygenLevel, 10),
      notes
    });

    setHeartRate('');
    setOxygenLevel('');
    setNotes('');
    alert('Vitals logged successfully!');
  };

  const handleReportUpload = async (e) => {
    e.preventDefault();
    if (!file || !currentUser?.patientId) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', `helphub/reports/${currentUser.patientId}`);

      const cloudinaryRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!cloudinaryRes.ok) {
        throw new Error('Cloudinary upload failed');
      }

      const cloudinaryData = await cloudinaryRes.json();
      const secureUrl = cloudinaryData.secure_url;

      addReport({
        id: `R-${Date.now()}`,
        patientId: currentUser.patientId,
        patientName: patientData?.name || currentUser.displayName || 'Patient',
        reportType,
        fileName: file.name,
        fileUrl: secureUrl,
        uploadedAt: new Date().toISOString()
      });

      setFile(null);
      alert('Report uploaded successfully!');
    } catch (error) {
      console.error('Error uploading report:', error);
      alert('Failed to upload report.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <main className="container dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>My Health Portal</h1>
            <p className="text-muted">Welcome back, {currentUser?.displayName || 'Patient'}.</p>
          </div>
        </header>

        <div className="stats-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="card" style={{ padding: '2rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
              <Activity size={24} /> Log Vitals
            </h2>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>Sync parameters from your smartwatch or enter them manually.</p>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label htmlFor="heartRate" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 'bold' }}>
                    <Heart size={18} color="#dc2626" /> Heart Rate (bpm)
                  </label>
                  <input 
                    id="heartRate"
                    type="number" 
                    className="input-base" 
                    value={heartRate}
                    onChange={(e) => setHeartRate(e.target.value)}
                    placeholder="e.g. 72"
                    min="30" max="250"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="oxygenLevel" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 'bold' }}>
                    <Wind size={18} color="#0284c7" /> Oxygen Level (%)
                  </label>
                  <input 
                    id="oxygenLevel"
                    type="number" 
                    className="input-base" 
                    value={oxygenLevel}
                    onChange={(e) => setOxygenLevel(e.target.value)}
                    placeholder="e.g. 98"
                    min="50" max="100"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="notes" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 'bold' }}>
                  <MessageSquare size={18} color="#4b5563" /> Notes for Doctor
                </label>
                <textarea 
                  id="notes"
                  className="input-base" 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How are you feeling?"
                  rows="3"
                  style={{ width: '100%', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: 'fit-content' }}>
                <Plus size={18} /> Submit Vitals
              </button>
            </form>
          </div>

          {/* Reports Section */}
          <div className="card" style={{ padding: '2rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
              <FileText size={24} /> My Reports
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
              {/* Upload Form */}
              <div style={{ padding: '1.5rem', backgroundColor: '#f9fafb', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Upload New Report</h3>
                <form onSubmit={handleReportUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Report Type</label>
                      <select 
                        className="input-base"
                        value={reportType}
                        onChange={(e) => setReportType(e.target.value)}
                        style={{ width: '100%' }}
                      >
                        <option value="Blood Test">Blood Test</option>
                        <option value="X-Ray">X-Ray</option>
                        <option value="MRI Scan">MRI Scan</option>
                        <option value="CT Scan">CT Scan</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>File Attachment</label>
                      <div className="file-upload-wrapper" style={{ margin: 0 }}>
                        <input 
                          type="file" 
                          id="patient-report-file" 
                          className="file-input-hidden"
                          onChange={(e) => setFile(e.target.files[0])}
                          required
                        />
                        <label htmlFor="patient-report-file" className="file-upload-box" style={{ width: '100%', padding: '1rem' }}>
                          <UploadCloud size={24} color="var(--color-primary)" />
                          <span className="file-name-display">
                            {file ? file.name : "Click to select a file"}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    className="btn btn-primary" 
                    disabled={isUploading}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: 'fit-content' }}
                  >
                    {isUploading ? (
                      <><Loader2 size={18} className="spin" /> Uploading...</>
                    ) : (
                      <><UploadCloud size={18} /> Upload Report</>
                    )}
                  </button>
                </form>
              </div>

              {/* List of Previous Reports */}
              <div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>My Previous Reports</h3>
                {patientReports.length > 0 ? (
                  <div className="table-container" style={{ border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <table className="patient-table">
                      <thead>
                        <tr>
                          <th>Type</th>
                          <th>Date</th>
                          <th>File</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patientReports.map(report => (
                          <tr key={report.id} className="patient-row">
                            <td>
                              <span className="report-type-badge">{report.reportType}</span>
                            </td>
                            <td className="text-muted">
                              {new Date(report.uploadedAt).toLocaleDateString()}
                            </td>
                            <td>
                              <a 
                                href={report.fileUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="btn-icon view-btn"
                                title="View File"
                              >
                                <ExternalLink size={18} className="text-primary" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '8px', border: '1px dashed var(--color-border)' }}>
                    <FileText size={32} color="var(--color-muted)" style={{ margin: '0 auto 1rem' }} />
                    <p className="text-muted">You have no reports uploaded yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
