import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Award, CheckCircle, Shield, BarChart3 } from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="container">
            <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}><span className="gradient-text">Profile</span></h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* User Info */}
                <div className="glass-panel animate-fade-in stagger-1">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <User size={32} color="white" />
                        </div>
                        <div>
                            <h2 style={{ fontWeight: 800, fontSize: '1.3rem' }}>{user?.name}</h2>
                            <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', marginTop: '4px' }}>
                                <Mail size={14} /> {user?.email}
                            </p>
                        </div>
                    </div>
                    <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                        <div style={{ textAlign: 'center', padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>{user?.scores?.resume || '—'}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Resume</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-violet)' }}>{user?.scores?.assessments?.length || 0}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Assessments</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>{user?.completedDomains?.length || 0}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Certified</div>
                        </div>
                    </div>
                </div>

                {/* Completed Domains */}
                <div className="glass-panel animate-fade-in stagger-2">
                    <h3 style={{ fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Award size={18} color="var(--accent-violet)" /> Earned Certifications
                    </h3>
                    {user?.completedDomains?.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {user.completedDomains.map((domain, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-md)' }}>
                                    <CheckCircle size={18} color="var(--accent-emerald)" />
                                    <span style={{ fontWeight: 600 }}>{domain}</span>
                                    <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Certified</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                            <Shield size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
                            <p>No certifications yet. Complete a domain test to earn one!</p>
                        </div>
                    )}
                </div>

                {/* Assessment History */}
                <div className="glass-panel animate-fade-in stagger-3" style={{ gridColumn: '1 / -1' }}>
                    <h3 style={{ fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <BarChart3 size={18} color="var(--accent-cyan)" /> Assessment History
                    </h3>
                    {user?.scores?.assessments?.length > 0 ? (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                                        <th style={{ padding: '12px 16px', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Task</th>
                                        <th style={{ padding: '12px 16px', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Score</th>
                                        <th style={{ padding: '12px 16px', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {user.scores.assessments.map((ass, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s' }}>
                                            <td style={{ padding: '14px 16px', fontWeight: 500 }}>{ass.title}</td>
                                            <td style={{ padding: '14px 16px' }}>
                                                <span className={`badge ${ass.score >= 75 ? 'badge-success' : 'badge-warning'}`}>{ass.score}%</span>
                                            </td>
                                            <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(ass.date).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                            <BarChart3 size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
                            <p>No assessments taken yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
