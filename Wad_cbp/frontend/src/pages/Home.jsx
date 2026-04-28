import { Link } from 'react-router-dom';
import { Sparkles, FileText, Compass, Award, ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';

const Home = () => {
    return (
        <div className="container">
            {/* Hero Section */}
            <div style={{ textAlign: 'center', paddingTop: '8vh', paddingBottom: '60px' }}>
                <div className="animate-fade-in" style={{ marginBottom: '20px' }}>
                    <span className="badge badge-info" style={{ fontSize: '0.85rem', padding: '8px 18px' }}>
                        <Zap size={14} /> AI-Powered Career Platform
                    </span>
                </div>
                <h1 className="animate-fade-in stagger-1" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.03em' }}>
                    Navigate Your Career<br />
                    <span className="gradient-text-animated">With Intelligence</span>
                </h1>
                <p className="animate-fade-in stagger-2" style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '580px', margin: '0 auto 40px auto', lineHeight: 1.7 }}>
                    Improve your resume, discover personalized learning roadmaps, ace assessments, and earn certificates — all powered by AI.
                </p>
                <div className="animate-fade-in stagger-3" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/register" className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                        <Sparkles size={18} /> Start Free <ArrowRight size={16} />
                    </Link>
                    <Link to="/login" className="btn btn-outline" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                        I have an account
                    </Link>
                </div>
            </div>

            {/* Features Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '40px' }}>
                {[
                    { icon: <FileText size={28} />, color: 'var(--accent-cyan)', title: 'Resume Analyzer', desc: 'Upload your resume and get AI-powered ATS scoring, keyword analysis, and actionable improvements.' },
                    { icon: <Compass size={28} />, color: 'var(--accent-violet)', title: 'Career Compass', desc: 'Get a personalized roadmap with learning resources, practice assessments, and domain mastery tests.' },
                    { icon: <BarChart3 size={28} />, color: 'var(--accent-pink)', title: 'Progress Tracker', desc: 'Visualize your growth with interactive charts tracking resume scores, assessments, and certifications.' },
                    { icon: <Award size={28} />, color: 'var(--accent-emerald)', title: 'Earn Certificates', desc: 'Pass domain mastery tests and download professional PDF certificates to showcase your skills.' },
                    { icon: <Zap size={28} />, color: 'var(--accent-amber)', title: 'AI-Powered Feedback', desc: 'Get instant, detailed feedback on your code submissions, resume content, and learning progress.' },
                    { icon: <Shield size={28} />, color: 'var(--accent-rose)', title: 'Secure & Private', desc: 'Your data is protected with JWT authentication, encrypted passwords, and secure file handling.' },
                ].map((feature, i) => (
                    <div key={i} className={`stat-card animate-fade-in stagger-${Math.min(i + 1, 5)}`} style={{ cursor: 'default' }}>
                        <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: `${feature.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: feature.color, marginBottom: '16px' }}>
                            {feature.icon}
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>{feature.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
