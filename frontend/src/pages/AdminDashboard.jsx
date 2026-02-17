import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, Users, Briefcase, Trash2, CheckCircle2, Clock, Download, BarChart3, TrendingUp, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const AdminDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            try {
                const jobsRes = await axios.get('/api/jobs', config);
                const appsRes = await axios.get('/api/applications', config);
                setJobs(jobsRes.data);
                setApplications(appsRes.data);
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        fetchData();
    }, [user.token]);

    const updateJobStatus = async (id, status) => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.put(`/api/jobs/${id}`, { status }, config);
        setJobs(jobs.map(job => job._id === id ? { ...job, status } : job));
    };

    const deleteJob = async (id) => {
        if (!window.confirm('Delete this job role permanently?')) return;
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/jobs/${id}`, config);
        setJobs(jobs.filter(job => job._id !== id));
    };

    const updateStatus = async (id, status) => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.put(`/api/applications/${id}/status`, { status }, config);
        setApplications(applications.map(app => app._id === id ? { ...app, status } : app));
    };

    const deleteApplication = async (id) => {
        if (!window.confirm('Remove this application?')) return;
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/applications/${id}`, config);
        setApplications(applications.filter(app => app._id !== id));
    };

    const downloadResume = async (id, name) => {
        const config = { headers: { Authorization: `Bearer ${user.token}` }, responseType: 'blob' };
        try {
            const response = await axios.get(`/api/applications/${id}/download`, config);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Resume-${name.split(' ')[0]}.pdf`);
            document.body.appendChild(link);
            link.click(); link.remove();
        } catch (err) { alert("File missing or expired."); }
    };

    return (
        <div className="container" style={{ paddingBottom: '6rem' }}>
            <header style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <span className="section-label">Management portal</span>
                    <h1>Recruitment Control</h1>
                    <p className="text-muted">Currently managing {jobs.length} active roles.</p>
                </div>
                <Link to="/admin/create-job" className="btn btn-primary">
                    <Plus size={18} /> New Job Role
                </Link>
            </header>

            {/* Quick Stats Dashboard */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                {[
                    { icon: <Briefcase color="var(--brand-light)" />, label: "Open Roles", value: jobs.filter(j => j.status === 'active').length },
                    { icon: <Users color="var(--brand-light)" />, label: "Candidate Pool", value: applications.length },
                    { icon: <TrendingUp color="var(--accent-success)" />, label: "Shortlisted", value: applications.filter(a => a.status === 'shortlisted').length },
                    { icon: <BarChart3 color="var(--brand-light)" />, label: "Match Quality", value: applications.length ? '84%' : 'N/A' }
                ].map((stat, i) => (
                    <div key={i} className="card" style={{ padding: '1.5rem', marginBottom: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{stat.label}</span>
                            {stat.icon}
                        </div>
                        <h2 style={{ margin: 0 }}>{stat.value}</h2>
                    </div>
                ))}
            </div>

            <div className="dashboard-layout">
                <section>
                    <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Your Postings <div style={{ height: '4px', width: '4px', borderRadius: '50%', background: 'var(--brand)' }}></div>
                    </h3>
                    {jobs.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', borderStyle: 'dashed' }}>
                            No roles created yet.
                        </div>
                    ) : (
                        jobs.map((job) => (
                            <div key={job._id} className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                    <div>
                                        <h3 style={{ marginBottom: '0.5rem' }}>{job.title}</h3>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {job.requiredSkills.map((s, i) => (
                                                <span key={i} style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--brand-light)', padding: '0.2rem 0.6rem', border: '1px solid var(--border)', borderRadius: '6px' }}>{s.skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.6rem' }}>
                                        <button onClick={() => updateJobStatus(job._id, job.status === 'active' ? 'filled' : 'active')} className="btn-secondary" style={{ padding: '0.5rem' }}>
                                            {job.status === 'active' ? <Clock size={16} /> : <CheckCircle2 size={16} />}
                                        </button>
                                        <button onClick={() => deleteJob(job._id)} className="btn-secondary" style={{ padding: '0.5rem', color: 'var(--accent-error)' }}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </section>

                <section>
                    <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Live Feed <div style={{ height: '4px', width: '4px', borderRadius: '50%', background: 'var(--accent-success)' }}></div>
                    </h3>
                    {applications.map((app) => (
                        <div key={app._id} className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                <div>
                                    <h4 style={{ fontSize: '1.05rem', marginBottom: '0.1rem' }}>{app.userId?.name}</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--brand-light)', fontWeight: 600 }}>{app.jobId?.title}</p>
                                </div>
                                <span className={`status-pill status-${app.status}`}>{app.status}</span>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                                    <span className="text-muted">Profile Fit Score</span>
                                    <span className="text-brand">{app.finalScore}%</span>
                                </div>
                                <div className="meter">
                                    <div className="meter-fill" style={{ width: `${app.finalScore}%` }}></div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <button onClick={() => updateStatus(app._id, 'shortlisted')} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flex: 1 }}>Shortlist</button>
                                <button onClick={() => updateStatus(app._id, 'rejected')} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flex: 1 }}>Reject</button>
                                <button onClick={() => downloadResume(app._id, app.userId?.name)} className="btn-secondary" style={{ padding: '0.5rem' }}><Download size={16} /></button>
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
