import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import jsPDF from 'jspdf';
import { Award, Code, Map, CheckCircle, Sparkles, BookOpen, ArrowRight, Trophy, XCircle, ExternalLink } from 'lucide-react';

const CareerCompass = () => {
    const { user } = useContext(AuthContext);
    const [step, setStep] = useState(1);
    const [domain, setDomain] = useState('Web Development');
    const [skillLevel, setSkillLevel] = useState('Beginner');
    const [goal, setGoal] = useState('Job');
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);
    const [submission, setSubmission] = useState('');
    const [assessmentResult, setAssessmentResult] = useState(null);
    const [testQuestions, setTestQuestions] = useState(null);
    const [userAnswers, setUserAnswers] = useState({});
    const [testResult, setTestResult] = useState(null);

    const apiHeaders = { Authorization: `Bearer ${user?.token}` };

    const handleGenerateRoadmap = async () => {
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/career/roadmap', { domain, skillLevel, goal }, { headers: apiHeaders });
            setRoadmap(res.data.roadmap);
            setStep(2);
        } catch (error) { console.error(error); }
        setLoading(false);
    };

    const handleEvaluateAssessment = async () => {
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/career/evaluate-assessment', { taskDescription: `Build a basic ${domain} component`, submissionText: submission }, { headers: apiHeaders });
            setAssessmentResult(res.data);
        } catch (error) { console.error(error); }
        setLoading(false);
    };

    const handleGenerateTest = async () => {
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/career/generate-test', { domain }, { headers: apiHeaders });
            setTestQuestions(res.data.questions);
            setStep(3);
        } catch (error) { console.error(error); }
        setLoading(false);
    };

    const handleSubmitTest = async () => {
        let scoreCount = 0;
        testQuestions.forEach((q, idx) => { if (userAnswers[idx] === q.answer) scoreCount++; });
        const percentage = Math.round((scoreCount / testQuestions.length) * 100);
        setTestResult({ score: percentage, passed: percentage >= 75 });
        try { await axios.post('http://localhost:5000/api/career/save-test-score', { domain, score: percentage }, { headers: apiHeaders }); } catch (e) {}
    };

    const generateCertificate = () => {
        const doc = new jsPDF();
        doc.setFillColor(10, 14, 23);
        doc.rect(0, 0, 210, 297, "F");
        doc.setDrawColor(139, 92, 246);
        doc.setLineWidth(2);
        doc.rect(15, 15, 180, 267);
        doc.setTextColor(139, 92, 246);
        doc.setFontSize(14);
        doc.text("AI CAREER NAVIGATOR", 105, 40, null, null, "center");
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(32);
        doc.text("Certificate of Completion", 105, 70, null, null, "center");
        doc.setFontSize(14);
        doc.setTextColor(136, 146, 164);
        doc.text("This is to certify that", 105, 100, null, null, "center");
        doc.setFontSize(36);
        doc.setTextColor(6, 182, 212);
        doc.text(user?.name || "Student", 105, 125, null, null, "center");
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text(`has successfully completed the`, 105, 155, null, null, "center");
        doc.setFontSize(22);
        doc.setTextColor(139, 92, 246);
        doc.text(`${domain} Module`, 105, 175, null, null, "center");
        doc.setFontSize(16);
        doc.setTextColor(16, 185, 129);
        doc.text(`Score: ${testResult?.score}%`, 105, 200, null, null, "center");
        doc.setTextColor(75, 85, 99);
        doc.setFontSize(10);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 105, 240, null, null, "center");
        doc.save(`${user?.name}_${domain}_Certificate.pdf`);
    };

    const steps = [
        { num: 1, label: 'Setup', icon: <Map size={16} /> },
        { num: 2, label: 'Learn & Practice', icon: <BookOpen size={16} /> },
        { num: 3, label: 'Certification', icon: <Award size={16} /> },
    ];

    return (
        <div className="container">
            <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}><span className="gradient-text">Career Compass</span></h1>
                <p style={{ color: 'var(--text-secondary)' }}>Your AI-guided path from learning to certification.</p>
            </div>

            {/* Stepper */}
            <div className="animate-fade-in stagger-1" style={{ display: 'flex', gap: '8px', marginBottom: '32px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '6px', border: '1px solid var(--border-subtle)' }}>
                {steps.map((s) => (
                    <button key={s.num} onClick={() => { if (s.num === 1 || roadmap) setStep(s.num); }}
                        disabled={s.num > 1 && !roadmap}
                        className={step === s.num ? 'btn btn-primary' : 'btn btn-ghost'}
                        style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', opacity: s.num > 1 && !roadmap ? 0.4 : 1 }}>
                        {s.icon} {s.label}
                    </button>
                ))}
            </div>

            {/* Step 1 */}
            {step === 1 && (
                <div className="glass-panel animate-scale" style={{ maxWidth: '520px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '24px', fontWeight: 800, fontSize: '1.3rem' }}><Sparkles size={20} style={{ verticalAlign: 'middle', color: 'var(--accent-violet)' }} /> Configure Your Path</h2>
                    <div className="form-group" style={{ marginBottom: '16px' }}>
                        <label>Target Domain</label>
                        <select className="input-field" value={domain} onChange={e => setDomain(e.target.value)}>
                            <option>Web Development</option><option>AI/ML</option><option>Cybersecurity</option><option>Data Science</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: '16px' }}>
                        <label>Skill Level</label>
                        <select className="input-field" value={skillLevel} onChange={e => setSkillLevel(e.target.value)}>
                            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: '28px' }}>
                        <label>Goal</label>
                        <select className="input-field" value={goal} onChange={e => setGoal(e.target.value)}>
                            <option>Job</option><option>Internship</option><option>Freelancing</option>
                        </select>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', padding: '13px' }} onClick={handleGenerateRoadmap} disabled={loading}>
                        {loading ? <><span className="spinner" /> Generating...</> : <><Sparkles size={16} /> Generate Roadmap</>}
                    </button>
                </div>
            )}

            {/* Step 2 */}
            {step === 2 && roadmap && (
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                    <div className="glass-panel animate-slide-left">
                        <h2 style={{ marginBottom: '24px', fontWeight: 800, fontSize: '1.2rem' }}>Your Roadmap</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {roadmap.map((item, i) => (
                                <div key={i} style={{ borderLeft: '3px solid var(--accent-violet)', paddingLeft: '16px', transition: 'all 0.3s', cursor: 'default' }}>
                                    <h4 style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.95rem' }}>
                                        <span className="badge badge-info" style={{ marginRight: '8px', padding: '2px 10px', fontSize: '0.7rem' }}>Step {item.step}</span>
                                        {item.title} <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.8rem' }}>({item.estimatedTime})</span>
                                    </h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '6px 0', lineHeight: 1.6 }}>{item.description}</p>
                                    <div style={{ marginTop: '6px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {item.resources?.map((res, idx) => {
                                            const name = typeof res === 'string' ? res : (res.name || res.title || JSON.stringify(res));
                                            const url = typeof res === 'object' && res.url ? res.url : null;
                                            return url ? (
                                                <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="badge badge-info" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                                                    <ExternalLink size={10} /> {name}
                                                </a>
                                            ) : (
                                                <span key={idx} className="badge badge-info">{name}</span>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-primary mt-6" style={{ width: '100%', marginTop: '28px' }} onClick={handleGenerateTest} disabled={loading}>
                            {loading ? <><span className="spinner" /> Loading Test...</> : <>Ready for Certification Test <ArrowRight size={16} /></>}
                        </button>
                    </div>

                    <div className="glass-panel animate-slide-right">
                        <h2 style={{ marginBottom: '20px', fontWeight: 800, fontSize: '1.2rem' }}><Code size={20} style={{ verticalAlign: 'middle', color: 'var(--accent-pink)' }} /> Practice Assessment</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>Write a code snippet demonstrating <strong>{domain}</strong> concepts.</p>
                        <textarea className="input-field" style={{ height: '160px', fontFamily: 'monospace', fontSize: '0.85rem', marginBottom: '16px' }} placeholder="// Paste your code here..." value={submission} onChange={e => setSubmission(e.target.value)} />
                        <button className="btn btn-primary" onClick={handleEvaluateAssessment} disabled={loading || !submission} style={{ width: '100%' }}>
                            {loading ? <><span className="spinner" /> Evaluating...</> : <><Sparkles size={16} /> Submit for AI Review</>}
                        </button>
                        {assessmentResult && (
                            <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <h3 style={{ fontWeight: 700 }}>Result</h3>
                                    <span className={`badge ${assessmentResult.score >= 75 ? 'badge-success' : 'badge-warning'}`}>{assessmentResult.score}/100</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '10px' }}>{assessmentResult.feedback}</p>
                                <ul style={{ paddingLeft: '16px' }}>{assessmentResult.improvements?.map((imp, i) => <li key={i} style={{ color: 'var(--accent-amber)', fontSize: '0.83rem', marginBottom: '4px' }}>{imp}</li>)}</ul>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Step 3 - Test */}
            {step === 3 && testQuestions && !testResult && (
                <div className="glass-panel animate-scale" style={{ maxWidth: '750px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '24px', fontWeight: 800 }}><Award size={22} style={{ verticalAlign: 'middle', color: 'var(--accent-violet)' }} /> Certification Test — {domain}</h2>
                    {testQuestions.map((q, idx) => (
                        <div key={idx} style={{ marginBottom: '24px', padding: '18px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                            <h4 style={{ marginBottom: '14px', fontSize: '0.95rem', fontWeight: 600 }}>{idx + 1}. {q.question}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {q.options.map((opt, oIdx) => (
                                    <label key={oIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: `1px solid ${userAnswers[idx] === opt ? 'var(--accent-violet)' : 'var(--border-subtle)'}`, background: userAnswers[idx] === opt ? 'rgba(139,92,246,0.08)' : 'transparent', transition: 'all 0.2s ease' }}>
                                        <input type="radio" name={`q-${idx}`} checked={userAnswers[idx] === opt} onChange={() => setUserAnswers({ ...userAnswers, [idx]: opt })} style={{ accentColor: 'var(--accent-violet)' }} />
                                        <span style={{ fontSize: '0.9rem' }}>{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }} onClick={handleSubmitTest}>Submit Test</button>
                </div>
            )}

            {/* Step 3 - Result */}
            {step === 3 && testResult && (
                <div className="glass-panel animate-scale" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '48px 32px' }}>
                    {testResult.passed ? (
                        <>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                                <Trophy size={40} color="var(--accent-emerald)" />
                            </div>
                            <h2 style={{ fontWeight: 800, marginBottom: '8px', color: 'var(--accent-emerald)' }}>Congratulations!</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>You scored <strong style={{ color: 'var(--accent-emerald)' }}>{testResult.score}%</strong></p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '28px' }}>You've earned your {domain} certificate.</p>
                            <button className="btn btn-primary" onClick={generateCertificate} style={{ padding: '13px 32px' }}><Award size={16} /> Download Certificate</button>
                        </>
                    ) : (
                        <>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(244,63,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                                <XCircle size={40} color="var(--accent-rose)" />
                            </div>
                            <h2 style={{ fontWeight: 800, marginBottom: '8px', color: 'var(--accent-rose)' }}>Not Quite</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>You scored <strong>{testResult.score}%</strong>. You need 75% to pass.</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '28px' }}>Review the roadmap and try again!</p>
                            <button className="btn btn-outline" onClick={() => { setTestResult(null); setUserAnswers({}); }}>Retake Test</button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default CareerCompass;
