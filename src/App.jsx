import React, { useState, useEffect, useRef } from 'react';
import {
  Upload, FileText, BarChart2, CheckCircle, XCircle, User, Briefcase,
  Search, Award, ChevronRight, Loader2, BrainCircuit, ArrowLeft, Plus,
  Users, LayoutGrid, Server, LogOut, Building2, Send, AlertTriangle, X
} from 'lucide-react';

// --- AYARLAR ---
// Backend'in bu adreste çalıştığından emin ol: python main.py
const BACKEND_API_URL = "http://localhost:8000";

// --- STYLES (MODAL STİLLERİ EKLENDİ) ---
const styles = `
  :root {
    --primary: #632024;
    --primary-dark: #4a1819;
    --bg-color: #f8fafc;
    --text-color: #1e293b;
    --text-light: #64748b;
    --border-color: #e2e8f0;
    --white: #ffffff;
    --success-bg: #f0fdf4;
    --success-text: #15803d;
    --danger-text: #ef4444;
    --gold: #D5B893;
  }

  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
  }

  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    position: relative;
  }

  .header {
    background: linear-gradient(90deg, var(--primary-dark) 0%, var(--primary) 100%);
    color: var(--white);
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 50;
    width: 100%;
    box-sizing: border-box;
    box-shadow: 0 4px 6px -1px rgba(99, 32, 36, 0.2);
    border-bottom: 2px solid var(--gold);
  }
  
  .header-logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: bold;
    font-size: 1.25rem;
    color: var(--white);
  }

  .header-btn {
    background-color: rgba(255,255,255,0.15);
    border: 1px solid rgba(255,255,255,0.2);
    color: white;
    padding: 0.35rem 0.85rem;
    border-radius: 0.35rem;
    cursor: pointer;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    transition: all 0.2s;
  }
  .header-btn:hover { 
    background-color: var(--gold); 
    color: var(--primary-dark);
    border-color: var(--gold);
  }

  .main-content {
    max-width: 1024px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
    width: 100%;
    box-sizing: border-box;
    flex: 1;
  }

  .section-title { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--primary-dark); }
  .section-subtitle { color: var(--text-light); margin-bottom: 2rem; font-size: 1rem; }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5rem;
    width: 100%;
  }
  
  .grid-cols-3 {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 1.5rem;
    align-items: start;
    width: 100%;
  }
  @media (max-width: 768px) { .grid-cols-3 { grid-template-columns: 1fr; } }

  .card {
    background: var(--white);
    border-radius: 1rem;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }
  
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 20px -5px rgba(99, 32, 36, 0.15);
    border-color: var(--gold);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
  }

  .card-title { font-weight: 700; font-size: 1.125rem; color: var(--text-color); margin: 0; }
  
  .badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .badge-green { background-color: var(--success-bg); color: var(--success-text); }
  .badge-blue { background-color: #fef3e8; color: #9a7b4f; border: 1px solid rgba(154, 123, 79, 0.2); }

  .meta-info {
    font-size: 0.875rem;
    color: var(--text-light);
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }
  .meta-item { display: flex; align-items: center; gap: 0.25rem; }

  .card-desc {
    font-size: 0.875rem;
    color: #475569;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card-footer {
    margin-top: auto;
    padding-top: 1rem;
    border-top: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .btn {
    padding: 0.6rem 1.2rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    transition: all 0.2s;
  }
  
  .btn-primary {
    background-color: var(--primary);
    color: white;
    box-shadow: 0 4px 6px -1px rgba(99, 32, 36, 0.3);
  }
  .btn-primary:hover { 
    background-color: var(--primary-dark); 
    transform: translateY(-1px);
    box-shadow: 0 6px 8px -1px rgba(99, 32, 36, 0.4);
  }
  .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }

  .btn-outline {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-light);
  }
  .btn-outline:hover { 
    border-color: var(--primary);
    color: var(--primary);
    background: #fff5f5; 
  }

  .login-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    width: 100%;
    padding: 1rem;
    box-sizing: border-box;
    background: linear-gradient(135deg, #f8fafc 0%, #fff1f2 100%);
  }
  
  .login-box {
    background: white;
    border-radius: 1.5rem;
    box-shadow: 0 25px 50px -12px rgba(99, 32, 36, 0.15);
    width: 100%;
    max-width: 400px;
    padding: 2.5rem;
    text-align: center;
    border: 1px solid rgba(255,255,255,0.5);
    margin: auto;
  }

  .role-btn {
    width: 100%;
    margin-bottom: 1rem;
    padding: 1.25rem;
    border: 2px solid var(--border-color);
    border-radius: 1rem;
    background: white;
    text-align: left;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    transition: all 0.2s;
    box-sizing: border-box;
  }
  .role-btn:hover {
    border-color: var(--primary);
    background-color: #fffbfc;
    transform: scale(1.02);
  }

  .analysis-summary {
    background: linear-gradient(135deg, var(--primary) 0%, #8a2c32 100%);
    color: white;
    padding: 2rem;
    border-radius: 1rem;
    margin-bottom: 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 15px -3px rgba(99, 32, 36, 0.3);
  }
  .analysis-summary::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gold);
  }

  .score-display { 
    font-size: 3.5rem; 
    font-weight: 800; 
    line-height: 1; 
    color: var(--gold);
    text-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }
  
  .list-item {
    display: flex;
    justify-content: space-between;
    padding: 1rem;
    border-bottom: 1px solid #f1f5f9;
    cursor: pointer;
    transition: background 0.2s;
  }
  .list-item:hover { background-color: #f8fafc; }
  
  ul.bullet-list { list-style-type: disc; padding-left: 1.25rem; margin: 0; color: #475569; font-size: 0.9rem; line-height: 1.5; }
  
  .hidden { display: none; }
  .flex-col { display: flex; flex-direction: column; }
  .flex-row { display: flex; flex-direction: row; align-items: center; }
  .gap-2 { gap: 0.5rem; }
  .gap-4 { gap: 1rem; }
  .mb-4 { margin-bottom: 1rem; }
  .mt-4 { margin-top: 1rem; }
  .w-full { width: 100%; }

  .error-banner {
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    color: #991b1b;
    padding: 1rem;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  /* MODAL STYLES */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  .modal-box {
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    width: 100%;
    max-width: 500px;
    position: relative;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  }
  .close-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-light);
  }
  .form-group {
    margin-bottom: 1rem;
  }
  .form-label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-color);
  }
  .form-input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    font-size: 1rem;
    box-sizing: border-box;
  }
  .form-input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(99, 32, 36, 0.1);
  }
  .form-textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    font-size: 1rem;
    min-height: 100px;
    box-sizing: border-box;
    font-family: inherit;
  }
`;

// --- SERVICE ---
const HirelyticsService = {
  // Veritabanından işleri çek
  async getJobs() {
    try {
      const response = await fetch(`${BACKEND_API_URL}/api/jobs`);
      if (!response.ok) throw new Error("Veriler alınamadı");
      return await response.json();
    } catch (error) {
      if (error.message === 'Failed to fetch') throw new Error('Backend bağlantısı kurulamadı. Lütfen sunucunun açık olduğundan emin olun.');
      throw error;
    }
  },

  // İlan oluştur
  async createJob(jobData) {
    try {
      const res = await fetch(`${BACKEND_API_URL}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData)
      });
      if (!res.ok) throw new Error("İlan oluşturulamadı");
      return await res.json();
    } catch (error) {
      throw error;
    }
  },

  // CV Yükleme
  async uploadCV(file, jobId) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_id', jobId);

    try {
      const response = await fetch(`${BACKEND_API_URL}/api/upload-cv`, {
        method: 'POST',
        body: formData
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: `HTTP ${response.status}` }));
        throw new Error(error.detail || 'Dosya yüklenemedi');
      }
      return await response.json();
    } catch (error) {
      if (error.message === 'Failed to fetch') throw new Error('Backend bağlantısı kurulamadı.');
      throw error;
    }
  },

  // Analiz Et
  async evaluateCandidate(jobId, candidateId, jobDescription, candidate) {
    try {
      const response = await fetch(`${BACKEND_API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: jobId,
          candidate_id: candidateId,
          job_description: jobDescription,
          candidate_name: candidate.name,
          cv_content: candidate.content
        })
      });
      if (!response.ok) {
        throw new Error('Analiz başarısız');
      }
      return await response.json();
    } catch (error) {
      return { isError: true, analysis: { summary: error.message } };
    }
  }
};

export default function HirelyticsApp() {
  const [role, setRole] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selJobId, setSelJobId] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [uploadingJobId, setUploadingJobId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  // YENİ STATE'LER (Modal ve Form için)
  const [showJobModal, setShowJobModal] = useState(false);
  const [newJobForm, setNewJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Tam Zamanlı',
    description: ''
  });

  const fileInputRef = useRef(null);
  const activeJob = jobs.find(j => j.id === selJobId);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await HirelyticsService.getJobs();
      setJobs(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // YENİ: İlan Kaydetme Fonksiyonu
  const handleSaveJob = async (e) => {
    e.preventDefault();
    if (!newJobForm.title || !newJobForm.description) {
      alert("Lütfen başlık ve açıklama giriniz.");
      return;
    }

    try {
      setLoadingMsg("İlan oluşturuluyor...");
      await HirelyticsService.createJob(newJobForm);
      await fetchJobs(); // Listeyi yenile
      setShowJobModal(false); // Modalı kapat
      setNewJobForm({ title: '', company: '', location: '', type: 'Tam Zamanlı', description: '' }); // Formu sıfırla
      alert("İlan başarıyla oluşturuldu!");
    } catch (e) {
      setErrorMsg(e.message);
    } finally {
      setLoadingMsg("");
    }
  };

  const runAnalysis = async () => {
    if (!activeJob) return;
    setIsAnalyzing(true);
    setErrorMsg('');
    setLoadingMsg("Analiz yapılıyor...");

    for (const cand of activeJob.candidates) {
      await HirelyticsService.evaluateCandidate(
        activeJob.id,
        cand.id,
        activeJob.description,
        cand
      );
    }

    await fetchJobs();
    setIsAnalyzing(false);
    setLoadingMsg('');
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !uploadingJobId) return;

    setErrorMsg('');
    setLoadingMsg(`${file.name} yükleniyor...`);

    try {
      await HirelyticsService.uploadCV(file, uploadingJobId);
      alert(`✅ ${file.name} başarıyla yüklendi!`);
      await fetchJobs();
    } catch (error) {
      setErrorMsg(`CV yüklenemedi: ${error.message}`);
    } finally {
      setUploadingJobId(null);
      setLoadingMsg('');
    }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>Yükleniyor...</div>;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* YENİ İLAN MODALI */}
      {showJobModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="close-btn" onClick={() => setShowJobModal(false)}>
              <X size={24} />
            </button>
            <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Yeni İlan Oluştur</h2>
            <form onSubmit={handleSaveJob}>
              <div className="form-group">
                <label className="form-label">İlan Başlığı</label>
                <input
                  className="form-input"
                  value={newJobForm.title}
                  onChange={(e) => setNewJobForm({ ...newJobForm, title: e.target.value })}
                  placeholder="Örn: Senior React Developer"
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Şirket</label>
                  <input
                    className="form-input"
                    value={newJobForm.company}
                    onChange={(e) => setNewJobForm({ ...newJobForm, company: e.target.value })}
                    placeholder="Şirket Adı"
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Konum</label>
                  <input
                    className="form-input"
                    value={newJobForm.location}
                    onChange={(e) => setNewJobForm({ ...newJobForm, location: e.target.value })}
                    placeholder="İstanbul / Uzaktan"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">İş Tanımı</label>
                <textarea
                  className="form-textarea"
                  value={newJobForm.description}
                  onChange={(e) => setNewJobForm({ ...newJobForm, description: e.target.value })}
                  placeholder="Aranan nitelikler ve görevler..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }}>
                {loadingMsg ? <Loader2 className="animate-spin" size={20} /> : 'İlanı Yayınla'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="app-container">
        {!role ? (
          <div className="login-wrapper">
            <div className="login-box">
              <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ backgroundColor: '#fff1f2', padding: '1rem', borderRadius: '50%', marginBottom: '1rem', border: '1px solid #ffe4e6' }}>
                  <BrainCircuit size={32} color="#632024" />
                </div>
                <h1 className="section-title">Hirelytics Giriş</h1>
                <p className="section-subtitle">AI Destekli İşe Alım Platformu</p>
              </div>

              <button onClick={() => setRole('candidate')} className="role-btn">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ backgroundColor: '#fff1f2', padding: '0.5rem', borderRadius: '50%' }}>
                    <User color="#632024" />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 'bold', color: '#632024' }}>İş Arayan</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>İlanlara başvur</div>
                  </div>
                </div>
                <ChevronRight color="#d1d5db" />
              </button>

              <button onClick={() => setRole('employer')} className="role-btn">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ backgroundColor: '#fdf8f3', padding: '0.5rem', borderRadius: '50%' }}>
                    <Building2 color="#9a7b4f" />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 'bold', color: '#4a1819' }}>İşveren</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Başvuruları yönet</div>
                  </div>
                </div>
                <ChevronRight color="#d1d5db" />
              </button>
            </div>
          </div>
        ) : (
          <>
            <header className="header">
              <div className="header-logo">
                <BrainCircuit size={24} />
                <span>Hirelytics</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {/* GÜNCELLENEN BUTON: MODALI AÇAR */}
                {role === 'employer' && (
                  <button onClick={() => setShowJobModal(true)} className="header-btn" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                    <Plus size={14} /> Yeni İlan
                  </button>
                )}
                <button onClick={() => { setRole(null); setSelJobId(null); }} className="header-btn">
                  <LogOut size={14} /> Çıkış
                </button>
              </div>
            </header>

            <main className="main-content">
              {errorMsg && (
                <div className="error-banner">
                  <AlertTriangle size={20} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {role === 'candidate' ? (
                <div>
                  <h2 className="section-title">Açık İlanlar</h2>
                  <p className="section-subtitle">Yeteneklerinize uygun pozisyonları keşfedin.</p>

                  <div className="grid">
                    {jobs.length === 0 && <p style={{ color: '#64748b' }}>Şu an aktif ilan bulunmuyor.</p>}
                    {jobs.map(job => (
                      <div key={job.id} className="card card-hover">
                        <div className="card-header">
                          <h3 className="card-title">{job.title}</h3>
                          <span className="badge badge-green">{job.status || 'Aktif'}</span>
                        </div>
                        <div className="meta-info">
                          <span className="meta-item"><Building2 size={14} /> {job.company}</span>
                          <span className="meta-item"><LayoutGrid size={14} /> {job.location}</span>
                        </div>
                        <p className="card-desc">{job.description}</p>
                        <div className="card-footer">
                          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                            <Users size={12} style={{ display: 'inline', marginRight: 4 }} />
                            {job.candidates ? job.candidates.length : 0} Başvuru
                          </span>
                          <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept=".pdf,.docx,.txt"
                            onChange={handleFileUpload}
                          />
                          <button
                            onClick={() => {
                              setUploadingJobId(job.id);
                              setTimeout(() => fileInputRef.current?.click(), 100);
                            }}
                            className="btn btn-primary"
                            disabled={uploadingJobId === job.id}
                          >
                            {uploadingJobId === job.id ?
                              <><Loader2 size={16} className="animate-spin" /> Yükleniyor</> :
                              <><Send size={16} /> Başvur</>
                            }
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  {!selJobId ? (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                          <h2 className="section-title">İlanlarım</h2>
                          <p className="section-subtitle">Aktif pozisyonlar ve aday durumu.</p>
                        </div>
                      </div>
                      <div className="grid">
                        {jobs.length === 0 && <div className="card">Henüz ilan yok. Sağ üstten 'Yeni İlan' oluşturun.</div>}
                        {jobs.map(job => (
                          <div key={job.id} onClick={() => setSelJobId(job.id)} className="card card-hover">
                            <div className="card-header">
                              <h3 className="card-title">{job.title}</h3>
                              <span className="badge badge-blue">{job.type}</span>
                            </div>
                            <p className="card-desc" style={{ marginBottom: 'auto' }}>{job.description}</p>
                            <div className="card-footer">
                              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{job.candidates ? job.candidates.length : 0} Başvuru</span>
                              {job.analysisResults && job.analysisResults.length > 0 &&
                                <span className="badge badge-green" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                  <CheckCircle size={12} /> Analizli
                                </span>
                              }
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <button onClick={() => setSelJobId(null)} className="btn btn-outline mb-4" style={{ border: 'none', paddingLeft: 0, color: '#64748b' }}>
                        <ArrowLeft size={16} /> Listeye Dön
                      </button>

                      <div className="grid-cols-3">
                        <div className="card" style={{ padding: 0, overflow: 'hidden', maxHeight: '80vh' }}>
                          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', fontWeight: 'bold', color: '#4a1819' }}>
                            Başvurular ({activeJob.candidates ? activeJob.candidates.length : 0})
                          </div>
                          <div style={{ overflowY: 'auto', flex: 1 }}>
                            {(!activeJob.candidates || activeJob.candidates.length === 0) && (
                              <div style={{ padding: '1rem', color: '#94a3b8', fontSize: '0.9rem' }}>Henüz başvuru yok.</div>
                            )}
                            {activeJob.candidates && activeJob.candidates.map(c => (
                              <div key={c.id} className="list-item">
                                <div>
                                  <div style={{ fontWeight: 600, color: '#1e293b' }}>{c.name}</div>
                                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{c.email || 'E-posta yok'}</div>
                                </div>
                                {c.analysis_result && <CheckCircle size={14} color="#15803d" />}
                              </div>
                            ))}
                          </div>
                          <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
                            <button
                              onClick={runAnalysis}
                              disabled={isAnalyzing || !activeJob.candidates || activeJob.candidates.length === 0}
                              className="btn btn-primary w-full"
                              style={{ justifyContent: 'center' }}
                            >
                              {isAnalyzing ?
                                <><Loader2 size={16} className="animate-spin" /> {loadingMsg}</> :
                                <><Server size={16} /> Analiz Başlat</>
                              }
                            </button>
                          </div>
                        </div>

                        <div className="flex-col gap-4">
                          {activeJob.analysisResults && activeJob.analysisResults.length > 0 ? (
                            <>
                              <div className="analysis-summary">
                                <div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <Award size={20} color="#D5B893" />
                                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>En Yüksek Skor</span>
                                  </div>
                                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{activeJob.analysisResults[0].candidateName}</div>
                                  <div style={{ fontSize: '0.9rem', opacity: 0.9, marginTop: '0.5rem' }}>{activeJob.analysisResults[0].analysis.summary}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                  <div className="score-display">{activeJob.analysisResults[0].scores.totalScore}</div>
                                  <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Toplam Puan</div>
                                </div>
                              </div>

                              {activeJob.analysisResults.map((res, idx) => (
                                <div key={idx} className="card" style={{ borderLeft: res.isError ? '4px solid #ef4444' : '4px solid #632024' }}>
                                  {/* Analiz Sonuç Kartları (Aynı kaldı) */}
                                  <div className="card-header">
                                    <div>
                                      <h3 className="card-title">{res.candidateName}</h3>
                                      {!res.isError && (
                                        <div className="flex-row gap-2 mt-4" style={{ marginTop: '0.5rem' }}>
                                          <span className="badge" style={{ backgroundColor: '#fff1f2', color: '#632024' }}>Beceri: {res.scores.skillMatch}</span>
                                          <span className="badge" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>Deneyim: {res.scores.experienceMatch}</span>
                                          <span className="badge" style={{ backgroundColor: '#f0fdf4', color: '#15803d' }}>Keyword: {res.scores.keywordMatch}</span>
                                        </div>
                                      )}
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4a1819' }}>{res.scores.totalScore}</div>
                                  </div>

                                  {res.isError ? (
                                    <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.5rem', borderRadius: '0.25rem' }}>{res.analysis.summary}</div>
                                  ) : (
                                    <>
                                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                        <div>
                                          <div style={{ color: '#15803d', fontWeight: 'bold', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <CheckCircle size={12} /> Güçlü Yönler
                                          </div>
                                          <ul className="bullet-list">
                                            {res.analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                          </ul>
                                        </div>
                                        <div>
                                          <div style={{ color: '#991b1b', fontWeight: 'bold', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <XCircle size={12} /> Gelişim Alanları
                                          </div>
                                          <ul className="bullet-list">
                                            {(res.analysis.missingSkills?.length > 0 ? res.analysis.missingSkills : ["Belirtilmemiş"]).map((s, i) => <li key={i}>{s}</li>)}
                                          </ul>
                                        </div>
                                      </div>
                                      <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', fontSize: '0.85rem', fontStyle: 'italic', color: '#64748b' }}>
                                        AI Özeti: "{res.analysis.summary}"
                                      </div>
                                    </>
                                  )}
                                </div>
                              ))}
                            </>
                          ) : (
                            !isAnalyzing && (
                              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', border: '2px dashed #cbd5e1', borderRadius: '0.75rem', backgroundColor: '#f8fafc' }}>
                                Analiz sonuçları burada görünecek.
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </main>
          </>
        )}
      </div>
    </>
  );
}