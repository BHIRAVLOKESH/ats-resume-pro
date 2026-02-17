import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Send, CheckCircle2, MapPin, Sparkles, LayoutGrid } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const UserDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const jobsRes = await axios.get('/api/jobs', config);
            const appsRes = await axios.get('/api/applications', config);
            setJobs(jobsRes.data);
            setApplications(appsRes.data);
        };
        fetchData();
    }, [user.token]);

    const availableJobs = jobs.filter(job => !applications.some(app => app.jobId?._id === job._id));

    return (
        <div className="container" style={{ paddingBottom: '6rem' }}>
            <header style={{ marginBottom: '5rem' }}>
                <span className="section-label">Candidate Dashboard</span>
                <h1>Hello, {user.name.split(' ')[0]}</h1>
                <p className="text-muted">You have {availableJobs.length} new roles to explore today.</p>
            </header>

            <div className="dashboard-layout">
                <section>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
                        <LayoutGrid size={20} className="text-brand" />
                        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Open Opportunities</h2>
                    </div>

                    {availableJobs.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                            <Sparkles size={40} className="text-brand" style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
                            <h3>No new roles found</h3>
                            <p className="text-muted">You've seen everything we have for now. Check back tomorrow!</p>
                        </div>
                    ) : (
                        availableJobs.map((job, idx) => (
                            <motion.div
                                key={job._id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="card"
                                style={{ padding: '2rem', marginBottom: '1.5rem' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ marginBottom: '0.75rem' }}>{job.title}</h3>
                                        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
                                                <MapPin size={14} /> Global / Remote
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
                                                <Briefcase size={14} /> Intermediate
                                            </div>
                                        </div>
                                    </div>
                                    <Link to={`/jobs/${job._id}`} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
                                        View Details
                                    </Link>
                                </div>
                            </motion.div>
                        ))
                    )}
                </section>

                <section>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
                        <Send size={20} className="text-brand" />
                        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>My Applications</h2>
                    </div>

                    {applications.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', borderStyle: 'dotted' }}>
                            Your progress will appear here.
                        </div>
                    ) : (
                        applications.map((app) => (
                            <div key={app._id} className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>{app.jobId?.title}</h3>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Submitted {new Date(app.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <span className={`status-pill status-${app.status}`}>{app.status}</span>
                                </div>

                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                                        <span className="text-muted">ATS Assessment Score</span>
                                        <span className="text-brand">{app.finalScore}%</span>
                                    </div>
                                    <div className="meter">
                                        <div className="meter-fill" style={{ width: `${app.finalScore}%` }}></div>
                                    </div>
                                </div>

                                {app.status === 'shortlisted' && (
                                    <div style={{ marginTop: '1.25rem', padding: '0.75rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <CheckCircle2 size={16} color="var(--accent-success)" />
                                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--accent-success)', fontWeight: 600 }}>Shortlisted for interview!</p>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </section>
            </div>
        </div>
    );
};

export default UserDashboard;
