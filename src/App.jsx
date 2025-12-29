import React, { useState, useEffect, useRef } from 'react';
import {
  Upload, FileText, BarChart2, CheckCircle, XCircle, User, Briefcase,
  Search, Award, ChevronRight, Loader2, BrainCircuit, ArrowLeft, Plus,
  Users, LayoutGrid, Server, LogOut, Building2, Send, AlertTriangle, X, Lock, Mail,
  ChevronDown, ChevronUp, Trophy, Filter, MapPin, Clock, ArrowRight, GraduationCap // Yeni ikon eklendi
} from 'lucide-react';

const BACKEND_API_URL = "http://localhost:8000";

// --- STYLES (GÜNCELLENDİ - Renkler ve Filtre Barı) ---
const styles = `
  :root {
    --primary: #800020; /* Daha zengin bir Bordo (Claret Red) */
    --primary-dark: #4a1819; /* Koyu Bordo */
    --bg-color: #f8fafc;
    --text-color: #1e293b; /* Standart metin rengi (koyu gri) */
    --text-light: #64748b;
    --border-color: #e2e8f0;
    --white: #ffffff;
    --success-bg: #f0fdf4;
    --success-text: #15803d;
    --gold: #D5B893;
  }
  html, body, #root { margin: 0; padding: 0; width: 100%; min-height: 100vh; font-family: -apple-system, sans-serif; background-color: var(--bg-color); color: var(--text-color); }
  .app-container { display: flex; flex-direction: column; min-height: 100vh; width: 100%; }
  /* Header Gradienti Bordo tonlarında */
  .header { background: linear-gradient(90deg, var(--primary-dark) 0%, var(--primary) 100%); color: var(--white); padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 50; border-bottom: 2px solid var(--gold); }
  .header-logo { display: flex; align-items: center; gap: 0.5rem; font-weight: bold; font-size: 1.25rem; color: var(--white); }
  .header-btn { background-color: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 0.35rem 0.85rem; border-radius: 0.35rem; cursor: pointer; font-size: 0.8rem; display: flex; align-items: center; gap: 0.25rem; }
  .header-btn:hover { background-color: var(--gold); color: var(--primary-dark); }
  .main-content { max-width: 1200px; /* Filtreler sığsın diye genişletildi */ margin: 0 auto; padding: 2rem 1.5rem; width: 100%; box-sizing: border-box; flex: 1; }
  .section-title { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--primary-dark); }
  .section-subtitle { color: var(--text-light); margin-bottom: 2rem; font-size: 1rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; width: 100%; }
  .grid-cols-3 { display: grid; grid-template-columns: 320px 1fr; gap: 1.5rem; align-items: start; width: 100%; }
  @media (max-width: 768px) { .grid-cols-3 { grid-template-columns: 1fr; } }
  .card { background: var(--white); border-radius: 1rem; border: 1px solid var(--border-color); padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); transition: all 0.3s ease; display: flex; flex-direction: column; }
  .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 20px -5px rgba(99, 32, 36, 0.15); border-color: var(--primary); /* Hover'da bordo kenarlık */ cursor: pointer; }
  .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
  /* GÜNCELLENDİ: Kart başlıkları artık Koyu Bordo */
  .card-title { font-weight: 700; font-size: 1.125rem; color: var(--primary-dark); margin: 0; }
  .badge { padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
  .badge-green { background-color: var(--success-bg); color: var(--success-text); }
  /* GÜNCELLENDİ: Mavi badge yerine daha sıcak, bordoya uyumlu bir ton */
  .badge-blue { background-color: #fff1f2; color: var(--primary); border: 1px solid rgba(128, 0, 32, 0.2); }
  .meta-info { font-size: 0.875rem; color: var(--text-light); display: flex; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
  .meta-item { display: flex; align-items: center; gap: 0.25rem; }
  .card-desc { font-size: 0.875rem; color: #475569; line-height: 1.6; margin-bottom: 1.5rem; }
  .card-footer { margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; }
  .btn { padding: 0.6rem 1.2rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; border: none; display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; transition: all 0.2s; }
  .btn-primary { background-color: var(--primary); color: white; box-shadow: 0 4px 6px -1px rgba(128, 0, 32, 0.3); }
  .btn-primary:hover { background-color: var(--primary-dark); transform: translateY(-1px); }
  .btn-outline { background: transparent; border: 1px solid var(--border-color); color: var(--text-light); }
  .btn-outline:hover { border-color: var(--primary); color: var(--primary); }
  .login-wrapper { display: flex; align-items: center; justify-content: center; min-height: 100vh; width: 100%; background: linear-gradient(135deg, #f8fafc 0%, #fff1f2 100%); }
  .login-box { background: white; border-radius: 1.5rem; box-shadow: 0 25px 50px -12px rgba(99, 32, 36, 0.15); width: 100%; max-width: 400px; padding: 2.5rem; border: 1px solid rgba(255,255,255,0.5); }
  
  /* Form Elements */
  .auth-tabs { display: flex; margin-bottom: 1.5rem; border-bottom: 2px solid #e2e8f0; }
  .auth-tab { flex: 1; padding: 1rem; text-align: center; cursor: pointer; font-weight: 600; color: #94a3b8; }
  .auth-tab.active { color: var(--primary); border-bottom: 2px solid var(--primary); margin-bottom: -2px; }
  
  .form-group { margin-bottom: 1rem; }
  .form-label { display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-color); }
  .form-input { width: 100%; padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 0.5rem; font-size: 1rem; box-sizing: border-box; }
  .form-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.1); }
  .form-textarea { width: 100%; padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 0.5rem; font-size: 1rem; min-height: 100px; box-sizing: border-box; font-family: inherit; }
  .form-textarea:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.1); }
  
  .analysis-summary { background: linear-gradient(135deg, var(--primary) 0%, #4a1819 100%); color: white; padding: 2rem; border-radius: 1rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; position: relative; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(99, 32, 36, 0.3); }
  .score-display { font-size: 3.5rem; font-weight: 800; line-height: 1; color: var(--gold); }
  .list-item { display: flex; justify-content: space-between; padding: 1rem; border-bottom: 1px solid #f1f5f9; cursor: pointer; transition: background 0.2s; }
  .list-item:hover { background-color: #f8fafc; }
  ul.bullet-list { list-style-type: disc; padding-left: 1.25rem; margin: 0; color: #475569; font-size: 0.9rem; line-height: 1.5; }
  .hidden { display: none; }
  .flex-col { display: flex; flex-direction: column; }
  .flex-row { display: flex; flex-direction: row; align-items: center; }
  .gap-2 { gap: 0.5rem; }
  .w-full { width: 100%; }
  .error-banner { background-color: #fef2f2; border: 1px solid #fecaca; color: #991b1b; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
  .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 1000; }
  .modal-box { background: white; padding: 2rem; border-radius: 1rem; width: 100%; max-width: 500px; position: relative; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
  .close-btn { position: absolute; top: 1rem; right: 1rem; background: none; border: none; cursor: pointer; color: var(--text-light); }
  
  .accordion-header { padding: 1.25rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center; background: white; transition: background 0.2s; }
  .accordion-header:hover { background-color: #f8fafc; }
  .accordion-content { padding: 1.5rem; border-top: 1px solid var(--border-color); background-color: #ffffff; animation: slideDown 0.3s ease-out; }
  @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }

  /* GÜNCELLENDİ: Filtreleme Bar Stili - Daha geniş ve düzenli */
  .filter-bar { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; background: white; padding: 1.25rem; border-radius: 1rem; border: 1px solid #e2e8f0; margin-bottom: 2rem; align-items: end; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
  .filter-item { display: flex; flex-direction: column; }
  
  /* Job Detail Page Styles */
  .job-detail-container { background: white; border-radius: 1rem; border: 1px solid var(--border-color); padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
  .job-detail-header { border-bottom: 1px solid var(--border-color); padding-bottom: 1.5rem; margin-bottom: 1.5rem; }
  /* GÜNCELLENDİ: Detay başlığı bordo */
  .job-detail-title { font-size: 2rem; font-weight: 800; color: var(--primary-dark); margin: 0 0 0.5rem 0; }
  .job-detail-company { font-size: 1.1rem; color: var(--text-light); display: flex; align-items: center; gap: 0.5rem; }
  .job-detail-tags { display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap; }
  .job-description-content { font-size: 1rem; line-height: 1.7; color: #334155; white-space: pre-wrap; margin-bottom: 2rem; }
`;

// --- SERVICE (Aynı) ---
const HirelyticsService = {
  async register(email, password, role) {
    const res = await fetch(`${BACKEND_API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Kayıt başarısız');
    }
    return await res.json();
  },

  async login(email, password) {
    const res = await fetch(`${BACKEND_API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Giriş başarısız');
    }
    return await res.json();
  },

  async getJobs() {
    try {
      const response = await fetch(`${BACKEND_API_URL}/api/jobs`);
      if (!response.ok) throw new Error("Veriler alınamadı");
      return await response.json();
    } catch (error) {
      if (error.message === 'Failed to fetch') throw new Error('Backend bağlantısı kurulamadı.');
      throw error;
    }
  },

  async createJob(jobData) {
    const res = await fetch(`${BACKEND_API_URL}/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData)
    });
    if (!res.ok) throw new Error("İlan oluşturulamadı");
    return await res.json();
  },

  async uploadCV(file, jobId, candidateInfo) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_id', jobId);
    formData.append('candidate_id', candidateInfo.uid);
    formData.append('candidate_email', candidateInfo.email);

    const response = await fetch(`${BACKEND_API_URL}/api/upload-cv`, {
      method: 'POST',
      body: formData
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: `HTTP ${response.status}` }));
      throw new Error(error.detail || 'Dosya yüklenemedi');
    }
    return await response.json();
  },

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
      if (!response.ok) throw new Error('Analiz başarısız');
      return await response.json();
    } catch (error) {
      return { isError: true, analysis: { summary: error.message } };
    }
  }
};

export default function HirelyticsApp() {
  // Auth State
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('hirelytics_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ email: '', password: '', role: 'candidate' });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // App State
  const [jobs, setJobs] = useState([]);
  const [selJobId, setSelJobId] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [uploadingJobId, setUploadingJobId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showJobModal, setShowJobModal] = useState(false);

  // GÜNCELLENDİ: Genişletilmiş Filtre State'i
  const [filters, setFilters] = useState({
    keyword: '',  // Genel arama (Şirket, Açıklama vb.)
    category: '', // Sadece İş Başlığı/Pozisyon
    location: '', // Şehir
    type: '',     // Çalışma Şekli
    experience: '' // Deneyim Seviyesi (Tahmini)
  });

  const [expandedJobId, setExpandedJobId] = useState(null);
  const [expandedResultId, setExpandedResultId] = useState(null);

  const [newJobForm, setNewJobForm] = useState({
    title: '', company: '', location: '', type: 'Tam Zamanlı', description: ''
  });

  const fileInputRef = useRef(null);
  const activeJob = jobs.find(j => j.id === selJobId);

  useEffect(() => {
    if (user) {
      fetchJobs();
    }
  }, [user]);

  const fetchJobs = async () => {
    try {
      const data = await HirelyticsService.getJobs();
      setJobs(data);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  // --- AUTH HANDLERS ---
  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      if (authMode === 'register') {
        await HirelyticsService.register(authForm.email, authForm.password, authForm.role);
        setAuthError('');
        alert("Kayıt başarılı! Lütfen giriş yapın.");
        setAuthMode('login');
      } else {
        const userData = await HirelyticsService.login(authForm.email, authForm.password);
        localStorage.setItem('hirelytics_user', JSON.stringify(userData));
        setUser(userData);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('hirelytics_user');
    setUser(null);
    setSelJobId(null);
    setAuthForm({ email: '', password: '', role: 'candidate' });
    setFilters({ keyword: '', category: '', location: '', type: '', experience: '' });
  };

  const handleSaveJob = async (e) => {
    e.preventDefault();
    try {
      setLoadingMsg("İlan oluşturuluyor...");
      await HirelyticsService.createJob({ ...newJobForm, employer_id: user.uid });
      await fetchJobs();
      setShowJobModal(false);
      setNewJobForm({ title: '', company: '', location: '', type: 'Tam Zamanlı', description: '' });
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
    setExpandedResultId(null);
    for (const cand of activeJob.candidates) {
      await HirelyticsService.evaluateCandidate(activeJob.id, cand.id, activeJob.description, cand);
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
      await HirelyticsService.uploadCV(file, uploadingJobId, user);
      alert(`✅ ${file.name} başarıyla yüklendi!`);
      await fetchJobs();
    } catch (error) {
      setErrorMsg(`CV yüklenemedi: ${error.message}`);
    } finally {
      setUploadingJobId(null);
      setLoadingMsg('');
    }
  };

  const getScore = (result) => {
    return result.scores?.totalScore || result.scores?.total_score || 0;
  };

  const getSortedResults = () => {
    if (!activeJob?.analysisResults) return [];
    return [...activeJob.analysisResults].sort((a, b) => getScore(b) - getScore(a));
  };

  const sortedResults = getSortedResults();
  const topCandidate = sortedResults.length > 0 ? sortedResults[0] : null;

  const toggleResult = (index) => {
    setExpandedResultId(expandedResultId === index ? null : index);
  };

  const toggleJobDescription = (id) => {
    setExpandedJobId(expandedJobId === id ? null : id);
  };

  // GÜNCELLENDİ: Gelişmiş Filtreleme Mantığı
  const filteredJobs = jobs.filter(job => {
    // 1. Genel Anahtar Kelime (Şirket veya Açıklama içinde)
    const keywordMatch = !filters.keyword ||
      job.company.toLowerCase().includes(filters.keyword.toLowerCase()) ||
      job.description.toLowerCase().includes(filters.keyword.toLowerCase());

    // 2. Kategori/Pozisyon (Sadece Başlıkta)
    const categoryMatch = !filters.category ||
      job.title.toLowerCase().includes(filters.category.toLowerCase());

    // 3. Lokasyon
    const locationMatch = !filters.location ||
      job.location.toLowerCase().includes(filters.location.toLowerCase());

    // 4. Çalışma Tipi
    const typeMatch = !filters.type ||
      job.type === filters.type;

    // 5. Deneyim (İş tanımı içinde tahmini arama)
    const experienceMatch = !filters.experience ||
      job.description.toLowerCase().includes(filters.experience.toLowerCase());

    return keywordMatch && categoryMatch && locationMatch && typeMatch && experienceMatch;
  });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* --- YENİ İLAN MODALI --- */}
      {showJobModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="close-btn" onClick={() => setShowJobModal(false)}><X size={24} /></button>
            <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Yeni İlan Oluştur</h2>
            <form onSubmit={handleSaveJob}>
              <div className="form-group">
                <label className="form-label">İlan Başlığı (Pozisyon)</label>
                <input className="form-input" value={newJobForm.title} onChange={(e) => setNewJobForm({ ...newJobForm, title: e.target.value })} required placeholder="Örn: React Geliştirici" />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Şirket</label>
                  <input className="form-input" value={newJobForm.company} onChange={(e) => setNewJobForm({ ...newJobForm, company: e.target.value })} placeholder="Örn: Hirelytics A.Ş." />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Konum</label>
                  <input className="form-input" value={newJobForm.location} onChange={(e) => setNewJobForm({ ...newJobForm, location: e.target.value })} placeholder="Örn: İstanbul, Uzaktan" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Çalışma Şekli</label>
                <select className="form-input" value={newJobForm.type} onChange={(e) => setNewJobForm({ ...newJobForm, type: e.target.value })}>
                  <option value="Tam Zamanlı">Tam Zamanlı</option>
                  <option value="Yarı Zamanlı">Yarı Zamanlı</option>
                  <option value="Stajyer">Stajyer</option>
                  <option value="Uzaktan">Uzaktan</option>
                  <option value="Hibrit">Hibrit</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">İş Tanımı ve Gereklilikler</label>
                <textarea className="form-textarea" value={newJobForm.description} onChange={(e) => setNewJobForm({ ...newJobForm, description: e.target.value })} required placeholder="İşin detaylarını, aranan deneyim seviyesini (örn: 3+ yıl, Junior, Senior) buraya yazınız." rows={6} />
              </div>
              <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }}>
                {loadingMsg ? <Loader2 className="animate-spin" size={20} /> : 'İlanı Yayınla'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="app-container">
        {!user ? (
          /* --- LOGIN / REGISTER EKRANI --- */
          <div className="login-wrapper">
            <div className="login-box">
              <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ backgroundColor: '#fff1f2', padding: '1rem', borderRadius: '50%', marginBottom: '1rem', border: '1px solid #ffe4e6' }}>
                  <BrainCircuit size={40} color="var(--primary)" />
                </div>
                <h1 className="section-title" style={{ color: 'var(--primary)' }}>Hirelytics</h1>
                <p className="section-subtitle">AI Destekli İşe Alım Platformu</p>
              </div>

              <div className="auth-tabs">
                <div className={`auth-tab ${authMode === 'login' ? 'active' : ''}`} onClick={() => setAuthMode('login')}>Giriş Yap</div>
                <div className={`auth-tab ${authMode === 'register' ? 'active' : ''}`} onClick={() => setAuthMode('register')}>Kayıt Ol</div>
              </div>

              {authError && <div className="error-banner" style={{ fontSize: '0.85rem' }}><AlertTriangle size={16} /> {authError}</div>}

              <form onSubmit={handleAuth}>
                <div className="form-group">
                  <label className="form-label">E-Posta</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={18} style={{ position: 'absolute', top: 12, left: 12, color: '#94a3b8' }} />
                    <input className="form-input" style={{ paddingLeft: '2.5rem' }} type="email" required
                      value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} placeholder="ornek@sirket.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Şifre</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={18} style={{ position: 'absolute', top: 12, left: 12, color: '#94a3b8' }} />
                    <input className="form-input" style={{ paddingLeft: '2.5rem' }} type="password" required
                      value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} placeholder="******" />
                  </div>
                </div>

                {authMode === 'register' && (
                  <div className="form-group">
                    <label className="form-label">Hesap Türü</label>
                    <select className="form-input" value={authForm.role} onChange={e => setAuthForm({ ...authForm, role: e.target.value })}>
                      <option value="candidate">İş Arayan (Aday)</option>
                      <option value="employer">İşveren</option>
                    </select>
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }} disabled={authLoading}>
                  {authLoading ? <Loader2 className="animate-spin" /> : (authMode === 'login' ? 'Giriş Yap' : 'Kayıt Ol')}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* --- ANA EKRAN (ROLE GÖRE) --- */
          <>
            <header className="header">
              <div className="header-logo">
                <BrainCircuit size={24} /> <span>Hirelytics</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <User size={14} /> {user.email} <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: 4 }}>{user.role === 'employer' ? 'İşveren' : 'Aday'}</span>
                </span>
                {user.role === 'employer' && (
                  <button onClick={() => setShowJobModal(true)} className="header-btn" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                    <Plus size={14} /> Yeni İlan
                  </button>
                )}
                <button onClick={logout} className="header-btn"><LogOut size={14} /> Çıkış</button>
              </div>
            </header>

            <main className="main-content">
              {errorMsg && <div className="error-banner"><AlertTriangle size={20} /><span>{errorMsg}</span></div>}

              {user.role === 'candidate' ? (
                /* --- ADAY EKRANI --- */
                <div>
                  {!selJobId ? (
                    // 1. İLAN LİSTELEME GÖRÜNÜMÜ
                    <div>
                      <h2 className="section-title">Açık İlanlar</h2>
                      <p className="section-subtitle">Kariyer hedeflerinize uygun en iyi pozisyonları bulun.</p>

                      {/* GÜNCELLENDİ: GENİŞLETİLMİŞ FİLTRELEME ALANI */}
                      <div className="filter-bar">
                        <div className="filter-item" style={{ flex: 2 }}>
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Search size={14} /> Anahtar Kelime</label>
                          <input
                            className="form-input"
                            placeholder="Şirket adı veya açıklama içinde ara..."
                            value={filters.keyword}
                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                          />
                        </div>
                        <div className="filter-item" style={{ flex: 2 }}>
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Briefcase size={14} /> Pozisyon / Unvan</label>
                          <input
                            className="form-input"
                            placeholder="Örn: React Geliştirici, Mimar..."
                            value={filters.category}
                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                          />
                        </div>
                        <div className="filter-item">
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> Şehir</label>
                          <input
                            className="form-input"
                            placeholder="Örn: İstanbul..."
                            value={filters.location}
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                          />
                        </div>
                        <div className="filter-item">
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><GraduationCap size={14} /> Deneyim (Tahmini)</label>
                          <select
                            className="form-input"
                            value={filters.experience}
                            onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                          >
                            <option value="">Farketmez</option>
                            <option value="Junior">Junior / Yeni Mezun</option>
                            <option value="Senior">Senior / Uzman</option>
                            <option value="Yıl">Deneyimli (Yıl belirtilmiş)</option>
                          </select>
                        </div>
                        <div className="filter-item">
                          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} /> Çalışma Şekli</label>
                          <select
                            className="form-input"
                            value={filters.type}
                            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                          >
                            <option value="">Tümü</option>
                            <option value="Tam Zamanlı">Tam Zamanlı</option>
                            <option value="Yarı Zamanlı">Yarı Zamanlı</option>
                            <option value="Stajyer">Stajyer</option>
                            <option value="Uzaktan">Uzaktan</option>
                            <option value="Hibrit">Hibrit</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid">
                        {filteredJobs.length === 0 && <p style={{ color: '#64748b', gridColumn: '1/-1', textAlign: 'center', padding: '2rem' }}>Aradığınız kriterlere uygun ilan bulunamadı. Filtreleri değiştirmeyi deneyin.</p>}
                        {filteredJobs.map(job => (
                          // TIKLANABİLİR KART (DETAY SAYFASINA GİDER)
                          <div key={job.id} className="card card-hover" onClick={() => setSelJobId(job.id)}>
                            <div className="card-header">
                              {/* Başlık rengi artık bordo */}
                              <h3 className="card-title">{job.title}</h3>
                              <span className="badge badge-green">{job.status || 'Aktif'}</span>
                            </div>
                            <div className="meta-info">
                              <span className="meta-item"><Building2 size={14} color="var(--primary)" /> {job.company}</span>
                              <span className="meta-item"><MapPin size={14} color="var(--text-light)" /> {job.location}</span>
                            </div>
                            <div className="meta-info" style={{ marginBottom: '0.5rem', marginTop: 'auto', paddingTop: '1rem' }}>
                              {/* Badge rengi bordoya uyumlu */}
                              <span className="badge badge-blue">{job.type}</span>
                              <span className="meta-item" style={{ fontSize: '0.85rem', color: 'var(--primary)', marginLeft: 'auto', fontWeight: 600 }}>
                                İncele <ArrowRight size={16} />
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // 2. İLAN DETAY SAYFASI
                    <div>
                      <button onClick={() => setSelJobId(null)} className="btn btn-outline mb-4" style={{ border: 'none', paddingLeft: 0, color: 'var(--text-light)' }}>
                        <ArrowLeft size={16} /> İlanlara Dön
                      </button>

                      {activeJob && (
                        <div className="job-detail-container">
                          <div className="job-detail-header">
                            <h1 className="job-detail-title">{activeJob.title}</h1>
                            <div className="job-detail-company">
                              <Building2 size={20} color="var(--primary)" /> {activeJob.company} &bull; <MapPin size={18} /> {activeJob.location}
                            </div>
                            <div className="job-detail-tags">
                              <span className="badge badge-blue" style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>{activeJob.type}</span>
                              <span className="badge badge-green" style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>Aktif İlan</span>
                              <span style={{ color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.9rem' }}>
                                <Users size={16} /> {activeJob.candidates ? activeJob.candidates.length : 0} başvuru
                              </span>
                            </div>
                          </div>

                          <div className="job-description-content">
                            <strong style={{ display: 'block', marginBottom: '1rem', fontSize: '1.2rem', color: 'var(--primary-dark)' }}>İş Tanımı ve Gereklilikler</strong>
                            {activeJob.description}
                          </div>

                          <div style={{ background: '#fff1f2', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid rgba(128,0,32,0.1)', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', marginTop: '3rem' }}>
                            <h3 style={{ margin: 0, color: 'var(--primary-dark)' }}>Bu Pozisyona Başvur</h3>
                            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>Lütfen güncel CV'nizi (.pdf veya .docx formatında) yükleyiniz.</p>

                            <div style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'center' }}>
                              <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileUpload} />
                              <button
                                onClick={() => {
                                  setUploadingJobId(activeJob.id);
                                  setTimeout(() => fileInputRef.current?.click(), 100);
                                }}
                                className="btn btn-primary"
                                style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
                                disabled={uploadingJobId === activeJob.id}
                              >
                                {uploadingJobId === activeJob.id ? <><Loader2 size={20} className="animate-spin" /> Yükleniyor...</> : <><Send size={20} /> CV Yükle ve Başvur</>}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                /* --- İŞVEREN EKRANI (Bordo Başlıklarla Güncellendi) --- */
                <div>
                  {!selJobId ? (
                    <div>
                      <h2 className="section-title">İlanlarım</h2>
                      <div className="grid">
                        {jobs.length === 0 && <div className="card">Henüz ilan yok. Sağ üstten 'Yeni İlan' oluşturun.</div>}
                        {jobs.map(job => (
                          <div key={job.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <div
                              className="accordion-header"
                              onClick={() => toggleJobDescription(job.id)}
                              style={{ borderBottom: expandedJobId === job.id ? '1px solid #e2e8f0' : 'none' }}
                            >
                              <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                  {/* Başlık Rengi Bordo */}
                                  <h3 className="card-title">{job.title}</h3>
                                  <span className="badge badge-blue">{job.type}</span>
                                </div>
                                <div className="meta-info" style={{ marginBottom: 0 }}>
                                  <span className="meta-item"><Users size={14} /> {job.candidates ? job.candidates.length : 0} Başvuru</span>
                                  {job.analysisResults && job.analysisResults.length > 0 && <span className="badge badge-green" style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: '0.5rem' }}><CheckCircle size={10} /> Analizli</span>}
                                </div>
                              </div>
                              <div style={{ marginLeft: '1rem' }}>
                                {expandedJobId === job.id ? <ChevronUp size={20} color="var(--text-light)" /> : <ChevronDown size={20} color="var(--text-light)" />}
                              </div>
                            </div>

                            {expandedJobId === job.id && (
                              <div className="accordion-content" style={{ backgroundColor: '#fdfdfd' }}>
                                <div style={{ marginBottom: '1rem' }}>
                                  <strong style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-dark)' }}>İş Tanımı:</strong>
                                  <p className="card-desc" style={{ marginBottom: 0 }}>{job.description}</p>
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); setSelJobId(job.id); }}
                                  className="btn btn-primary w-full"
                                  style={{ justifyContent: 'center' }}
                                >
                                  <Users size={16} /> Başvuruları Yönet & Analiz Et
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* --- DETAY / ANALİZ EKRANI --- */
                    <div>
                      <button onClick={() => setSelJobId(null)} className="btn btn-outline mb-4" style={{ border: 'none', paddingLeft: 0, color: 'var(--text-light)' }}><ArrowLeft size={16} /> Listeye Dön</button>
                      <div className="grid-cols-3">
                        <div className="card" style={{ padding: 0, overflow: 'hidden', maxHeight: '80vh' }}>
                          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', fontWeight: 'bold', color: 'var(--primary-dark)' }}>Başvurular ({activeJob.candidates ? activeJob.candidates.length : 0})</div>
                          <div style={{ overflowY: 'auto', flex: 1 }}>
                            {(!activeJob.candidates || activeJob.candidates.length === 0) && <div style={{ padding: '1rem', color: 'var(--text-light)' }}>Henüz başvuru yok.</div>}
                            {activeJob.candidates && activeJob.candidates.map(c => (
                              <div key={c.id} className="list-item">
                                <div><div style={{ fontWeight: 600, color: 'var(--primary-dark)' }}>{c.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{c.email || 'E-posta yok'}</div></div>
                                {c.analysis_result && <CheckCircle size={14} color="var(--success-text)" />}
                              </div>
                            ))}
                          </div>
                          <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
                            <button onClick={runAnalysis} disabled={isAnalyzing || !activeJob.candidates || activeJob.candidates.length === 0} className="btn btn-primary w-full" style={{ justifyContent: 'center' }}>
                              {isAnalyzing ? <><Loader2 size={16} className="animate-spin" /> {loadingMsg}</> : <><Server size={16} /> Analiz Başlat</>}
                            </button>
                          </div>
                        </div>

                        <div className="flex-col gap-4">
                          {topCandidate && !isAnalyzing && (
                            <div className="analysis-summary" style={{ marginBottom: '1.5rem', cursor: 'default' }}>
                              <div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '0.5rem', opacity: 0.9 }}>
                                  <Trophy size={16} style={{ display: 'inline', marginBottom: -2 }} /> En İyi Aday
                                </div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{topCandidate.candidateName}</div>
                              </div>
                              <div className="score-display">{getScore(topCandidate)}</div>
                            </div>
                          )}

                          {sortedResults.map((res, index) => (
                            <div key={index} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                              <div
                                className="accordion-header"
                                onClick={() => toggleResult(index)}
                                style={{ backgroundColor: expandedResultId === index ? '#fff1f2' : 'white' }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--primary-dark)' }}>{res.candidateName}</div>
                                  <span className={`badge ${getScore(res) >= 70 ? 'badge-green' : 'badge-blue'}`}>
                                    Skor: {getScore(res)}
                                  </span>
                                </div>
                                <div>
                                  {expandedResultId === index ? <ChevronUp size={20} color="var(--text-light)" /> : <ChevronDown size={20} color="var(--text-light)" />}
                                </div>
                              </div>

                              {expandedResultId === index && (
                                <div className="accordion-content">
                                  <p style={{ margin: '0 0 1.5rem 0', fontStyle: 'italic', color: 'var(--text-light)', lineHeight: '1.6' }}>
                                    "{res.analysis.summary}"
                                  </p>

                                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.85rem' }}>
                                    <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #dcfce7' }}>
                                      <div style={{ color: 'var(--success-text)', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <CheckCircle size={16} /> Güçlü Yönler
                                      </div>
                                      <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#166534' }}>
                                        {res.analysis.strengths?.map((s, k) => <li key={k} style={{ marginBottom: '0.25rem' }}>{s}</li>)}
                                      </ul>
                                    </div>

                                    <div style={{ background: '#fef2f2', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #fee2e2' }}>
                                      <div style={{ color: '#991b1b', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <XCircle size={16} /> Gelişim Alanları
                                      </div>
                                      <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#991b1b' }}>
                                        {res.analysis.missingSkills?.map((s, k) => <li key={k} style={{ marginBottom: '0.25rem' }}>{s}</li>)}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}

                          {!activeJob.analysisResults?.length && activeJob.candidates?.length > 0 && !isAnalyzing && (
                            <div className="card" style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem' }}>
                              <p>Henüz analiz yapılmadı.</p>
                              <p style={{ fontSize: '0.9rem' }}>Sol taraftaki "Analiz Başlat" butonuna tıklayın.</p>
                            </div>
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