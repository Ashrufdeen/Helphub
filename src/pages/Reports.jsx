import { useState } from 'react';
import { useReports } from '../contexts/ReportContext';
import { usePatients } from '../contexts/PatientContext';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { UploadCloud, File, Search, Loader2, ExternalLink, FileText, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import './Reports.css';

export default function Reports() {
  const { reports, addReport } = useReports();
  const { patients } = usePatients();
  const { currentUser } = useAuth();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const loading = false;
  
  // AI Search State
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiFilterIds, setAiFilterIds] = useState(null);

  // Form State
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [reportType, setReportType] = useState('Blood Test');
  const [file, setFile] = useState(null);

  // Cloudinary credentials from env
  const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'helphub_preset';
  const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'demo';

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !selectedPatientId) return;

    setIsUploading(true);
    try {
      // 1. Upload to Cloudinary
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      // Optional: Add folder
      formData.append('folder', `helphub/reports/${selectedPatientId}`);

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

      // 2. Save metadata to ReportContext
      const patient = patients.find(p => p.id === selectedPatientId);
      
      addReport({
        id: `R-${Date.now()}`,
        patientId: selectedPatientId,
        patientName: patient?.name || 'Unknown',
        reportType,
        fileName: file.name,
        fileUrl: secureUrl,
        uploadedAt: new Date().toISOString()
      });

      // Clear form and refresh
      setFile(null);
      setSelectedPatientId('');
      alert('Report uploaded successfully!');
    } catch (error) {
      console.error('Error in upload flow:', error);
      alert('Failed to upload report. Check console for details.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAiSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setIsAiSearching(true);
    try {
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
      let model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `You are a medical assistant search API.
      I have the following array of patient reports in my database:
      ${JSON.stringify(reports.map(r => ({id: r.id, patientName: r.patientName, reportType: r.reportType, uploadedAt: r.uploadedAt})))}
      
      The user searched for: "${searchTerm}"
      
      Return a flat JSON array containing ONLY the string IDs of the reports that match this search criteria. If none match, return an empty array [].
      Do not include any other text or markdown, just the JSON array of strings. Make sure the output is ONLY a valid JSON array format like ["id1", "id2"].`;

      let result;
      try {
        result = await model.generateContent(prompt);
      } catch (fallbackError) {
        console.warn("Primary model failed, falling back to gemini-pro", fallbackError);
        model = genAI.getGenerativeModel({ model: "gemini-pro" });
        result = await model.generateContent(prompt);
      }

      let text = result.response.text().trim();
      
      if (text.startsWith('\`\`\`')) {
        text = text.replace(/^\`\`\`(json)?/i, '').replace(/\`\`\`$/, '').trim();
      }
      
      const ids = JSON.parse(text);
      if (Array.isArray(ids)) {
        setAiFilterIds(ids);
      } else {
        setAiFilterIds([]);
      }
    } catch (error) {
      console.warn("AI Search Failed (Likely invalid or restricted API Key). Falling back to basic search filter.", error.message);
      // Automatically fallback to text filtering since the AI couldn't filter it for us:
      setAiFilterIds(null);
    } finally {
      setIsAiSearching(false);
    }
  };

  const filteredReports = reports.filter(r => {
    if (aiFilterIds !== null) {
      return aiFilterIds.includes(r.id);
    }
    return r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           r.reportType.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="page-wrapper bg-gray-50">
      <Navbar />
      
      <main className="container reports-main">
        <header className="dashboard-header">
          <div>
            <h1>Patient Reports</h1>
            <p className="text-muted">Upload and manage patient medical records</p>
          </div>
        </header>

        <div className="reports-layout">
          {/* Upload Section */}
          {currentUser?.role === 'Doctor' && (
            <div className="reports-sidebar">
              <div className="card upload-card">
                <h3>Upload New Report</h3>
                <form onSubmit={handleUpload} className="upload-form">
                  <div className="form-group">
                    <label>Select Patient</label>
                    <select 
                      className="input-base" 
                      value={selectedPatientId}
                      onChange={(e) => setSelectedPatientId(e.target.value)}
                      required
                    >
                      <option value="" disabled>-- Select Patient --</option>
                      {patients.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Report Type</label>
                    <select 
                      className="input-base"
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <option value="Blood Test">Blood Test</option>
                      <option value="X-Ray">X-Ray</option>
                      <option value="MRI Scan">MRI Scan</option>
                      <option value="CT Scan">CT Scan</option>
                      <option value="Discharge Summary">Discharge Summary</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>File Attachment</label>
                    <div className="file-upload-wrapper">
                      <input 
                        type="file" 
                        id="report-file" 
                        className="file-input-hidden"
                        onChange={(e) => setFile(e.target.files[0])}
                        required
                      />
                      <label htmlFor="report-file" className="file-upload-box">
                        <UploadCloud size={24} color="var(--color-primary)" />
                        <span className="file-name-display">
                          {file ? file.name : "Click to select a file"}
                        </span>
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary btn-block" 
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <><Loader2 size={18} className="spin" /> Uploading...</>
                    ) : (
                      <><UploadCloud size={18} /> Upload Report</>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* List Section */}
          <div className="reports-content card">
            <div className="reports-list-header">
              <h3>Recent Reports</h3>
              <div className="search-bar-container">
                <div className="search-bar ai-search-bar">
                  <Search className="search-icon" size={18} />
                  <input 
                    type="text" 
                    className="input-base" 
                    placeholder="Search name, type, or ask AI..." 
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      if (aiFilterIds !== null) setAiFilterIds(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAiSearch();
                    }}
                  />
                  {aiFilterIds !== null && (
                    <button 
                      className="clear-search-btn"
                      onClick={() => { setSearchTerm(''); setAiFilterIds(null); }}
                      title="Clear AI Search"
                    >
                      ×
                    </button>
                  )}
                </div>
                <button 
                  className={`btn btn-sparkle ${isAiSearching ? 'pulsing' : ''}`}
                  onClick={handleAiSearch}
                  disabled={isAiSearching || !searchTerm.trim()}
                  title="Ask AI to filter reports"
                >
                  {isAiSearching ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
                  <span className="hidden-mobile">AI Search</span>
                </button>
              </div>
            </div>

            <div className="table-container">
              {loading ? (
                <div className="loading-state">
                  <Loader2 size={32} className="spin text-primary" />
                  <p>Loading reports...</p>
                </div>
              ) : filteredReports.length > 0 ? (
                <table className="patient-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Type</th>
                      <th>Date</th>
                      <th>File</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map(report => (
                      <tr key={report.id} className="patient-row">
                        <td className="font-semibold">{report.patientName}</td>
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
                            <File size={18} />
                            <ExternalLink size={14} className="ext-icon" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state">
                  <FileText size={48} className="empty-icon" />
                  <p>No reports found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
