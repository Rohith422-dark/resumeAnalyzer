import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Target, Sparkles } from 'lucide-react';

const ResumeAnalyzer = () => {
    const { user } = useContext(AuthContext);
    const [file, setFile] = useState(null);
    const [jobRole, setJobRole] = useState('Software Developer');
    const [experienceLevel, setExperienceLevel] = useState('Fresher');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [dragOver, setDragOver] = useState(false);

    const handleDrop = (e) => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files.length) setFile(e.dataTransfer.files[0]); };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobRole', jobRole);
        formData.append('experienceLevel', experienceLevel);
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/resume/analyze', formData, {
                headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${user.token}` }
            });
            setResult(res.data);
        } catch (error) { alert('Failed to analyze resume.'); }
        setLoading(false);
    };

    return (
        <div className="container">
            <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}><span className="gradient-text">Resume Analyzer</span></h1>
                <p style={{ color: 'var(--text-secondary)' }}>Get AI-powered ATS scoring and actionable feedback.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: result ? '380px 1fr' : '1fr', gap: '24px' }}>
                <div className="glass-panel animate-fade-in stagger-1">
                    <form onSubmit={handleUpload}>
                        <div className="form-group" style={{ marginBottom: '16px' }}>
                            <label>Target Job Role</label>
                            <input type="text" className="input-field" value={jobRole} onChange={e => setJobRole(e.target.value)} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: '20px' }}>
                            <label>Experience Level</label>
                            <select className="input-field" value={experienceLevel} onChange={e => setExperienceLevel(e.target.value)}>
                                <option>Fresher</option><option>1-3 Years</option><option>3-5 Years</option><option>5+ Years</option>
                            </select>
                        </div>
                        <div onDragOver={(e) => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={handleDrop}
                            style={{ border: `2px dashed ${dragOver ? 'var(--accent-violet)' : 'var(--border-subtle)'}`, padding: '36px 20px', textAlign: 'center', borderRadius: 'var(--radius-lg)', marginBottom: '20px', cursor: 'pointer', background: dragOver ? 'rgba(139,92,246,0.05)' : 'rgba(255,255,255,0.01)', transition: 'all 0.3s ease' }}>
                            <UploadCloud size={40} color={dragOver ? 'var(--accent-violet)' : 'var(--text-muted)'} style={{ marginBottom: '12px' }} />
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '10px' }}>
                                {file ? <><FileText size={14} style={{ verticalAlign: 'middle' }} /> {file.name}</> : 'Drag & drop or click to browse'}
                            </p>
                            <input type="file" onChange={e => setFile(e.target.files[0])} accept=".pdf,.docx" style={{ width: '100%', opacity: 0.7, fontSize: '0.8rem' }} />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '13px' }} disabled={loading || !file}>
                            {loading ? <><span className="spinner" /> Analyzing...</> : <><Sparkles size={16} /> Analyze Resume</>}
                        </button>
                    </form>
                </div>
                {result && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                            <div className="score-ring" style={{ color: result.score >= 75 ? 'var(--accent-emerald)' : 'var(--accent-amber)', flexShrink: 0 }}>{result.score}</div>
                            <div style={{ flex: 1 }}>
                                <h2 style={{ fontWeight: 800, marginBottom: '4px' }}>Resume Score</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{result.score >= 75 ? 'Great resume!' : 'Room for improvement.'}</p>
                                <div className="progress-bar" style={{ marginTop: '10px' }}><div className="progress-fill" style={{ width: `${result.score}%` }} /></div>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            {Object.entries(result.feedback || {}).map(([key, value]) => (
                                <div key={key} className="stat-card">
                                    <h4 style={{ textTransform: 'capitalize', fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Target size={14} /> {key}</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>{value}</p>
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="glass-panel">
                                <h4 style={{ color: 'var(--accent-rose)', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={16} /> Missing Skills</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>{result.suggestions?.missingSkills?.map((s, i) => <span key={i} className="badge badge-warning">{s}</span>)}</div>
                            </div>
                            <div className="glass-panel">
                                <h4 style={{ color: 'var(--accent-emerald)', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={16} /> Tips</h4>
                                <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.8 }}>{result.suggestions?.improvementTips?.map((t, i) => <li key={i}>{t}</li>)}</ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeAnalyzer;
