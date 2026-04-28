import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { FileText, Compass, TrendingUp, Award, ArrowRight, Zap } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    const lineChartData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Now'],
        datasets: [{
            label: 'Performance',
            data: [55, 63, 70, 75, 82, user?.scores?.assessments?.length > 0 ? user.scores.assessments[user.scores.assessments.length - 1].score : 88],
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#8b5cf6',
            pointBorderColor: '#0a0e17',
            pointBorderWidth: 3,
            pointRadius: 5,
            pointHoverRadius: 8,
        }]
    };

    const lineOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#8892a4',
                borderColor: 'rgba(139, 92, 246, 0.3)',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
            }
        },
        scales: {
            x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#4b5563' } },
            y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#4b5563' }, min: 0, max: 100 }
        }
    };

    const doughnutData = {
        labels: ['Completed', 'Remaining'],
        datasets: [{
            data: [user?.completedDomains?.length || 1, 4 - (user?.completedDomains?.length || 1)],
            backgroundColor: ['rgba(6, 182, 212, 0.8)', 'rgba(255, 255, 255, 0.04)'],
            borderColor: ['rgba(6, 182, 212, 1)', 'rgba(255,255,255,0.06)'],
            borderWidth: 2,
            cutout: '75%',
        }]
    };

    const doughnutOptions = {
        responsive: true,
        plugins: { legend: { display: false } }
    };

    const quickActions = [
        { icon: <FileText size={22} />, title: 'Analyze Resume', desc: 'Upload & score your resume', link: '/resume', color: 'var(--accent-cyan)' },
        { icon: <Compass size={22} />, title: 'Career Compass', desc: 'Generate your roadmap', link: '/career', color: 'var(--accent-violet)' },
        { icon: <Award size={22} />, title: 'Take a Test', desc: 'Earn a certificate', link: '/career', color: 'var(--accent-pink)' },
    ];

    return (
        <div className="container">
            {/* Greeting */}
            <div className="animate-fade-in" style={{ marginBottom: '36px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '6px' }}>
                    Welcome back, <span className="gradient-text">{user?.name}</span> 👋
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Here's an overview of your career progress.</p>
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                <div className="stat-card animate-fade-in stagger-1">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>Resume Score</span>
                        <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FileText size={18} color="var(--accent-cyan)" />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 800, color: user?.scores?.resume > 75 ? 'var(--accent-emerald)' : user?.scores?.resume > 0 ? 'var(--accent-amber)' : 'var(--text-primary)' }}>
                        {user?.scores?.resume || '—'}
                    </div>
                    <div className="progress-bar" style={{ marginTop: '12px' }}>
                        <div className="progress-fill" style={{ width: `${user?.scores?.resume || 0}%` }} />
                    </div>
                </div>

                <div className="stat-card animate-fade-in stagger-2">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>Domains Cleared</span>
                        <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Award size={18} color="var(--accent-violet)" />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 800 }}>
                        {user?.completedDomains?.length || 0}<span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}> / 4</span>
                    </div>
                    <div className="progress-bar" style={{ marginTop: '12px' }}>
                        <div className="progress-fill" style={{ width: `${((user?.completedDomains?.length || 0) / 4) * 100}%` }} />
                    </div>
                </div>

                <div className="stat-card animate-fade-in stagger-3">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>Assessments</span>
                        <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'rgba(236, 72, 153, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp size={18} color="var(--accent-pink)" />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 800 }}>
                        {user?.scores?.assessments?.length || 0}
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        Latest: {user?.scores?.assessments?.[user?.scores?.assessments?.length - 1]?.score || '—'}%
                    </span>
                </div>
            </div>

            {/* Charts + Quick Actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', marginBottom: '32px' }}>
                <div className="glass-panel animate-fade-in stagger-3">
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <TrendingUp size={18} color="var(--accent-violet)" /> Performance Trend
                    </h3>
                    <Line data={lineChartData} options={lineOptions} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="glass-panel animate-fade-in stagger-4" style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '0 0 auto' }}>
                        <div style={{ width: '100px' }}>
                            <Doughnut data={doughnutData} options={doughnutOptions} />
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 700, marginBottom: '4px' }}>Domain Mastery</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user?.completedDomains?.length || 0} of 4 domains completed</p>
                        </div>
                    </div>

                    {quickActions.map((action, i) => (
                        <Link key={i} to={action.link} className={`stat-card animate-fade-in stagger-${Math.min(i + 3, 5)}`} style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', cursor: 'pointer' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: `${action.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: action.color, flexShrink: 0 }}>
                                {action.icon}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{action.title}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{action.desc}</div>
                            </div>
                            <ArrowRight size={16} color="var(--text-muted)" />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
