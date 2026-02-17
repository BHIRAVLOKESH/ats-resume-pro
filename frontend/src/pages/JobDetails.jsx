import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { UploadCloud, CheckCircle2, ArrowLeft, Target, ShieldCheck, FileText } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const res = await axios.get(`/api/jobs/${id}`, config);
            setJob(res.data);
        };
        fetchJob();
    }, [id, user.token]);

    const handleApply = async (e) => {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobId', id);

        const config = { headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${user.token}` } };

        try {
            await axios.post('/api/applications', formData, config);
            alert('Application sent successfully.');
            navigate('/dashboard');
        } catch (err) {
            alert('Failed to submit application.');
        } finally {
            setUploading(false);
        }
    };

    if (!job) return null;

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <button onClick={() => navigate(-1)} className="btn-secondary" style={{ marginBottom: '2.5rem' }}>
                <ArrowLeft size={16} /> All Roles
            </button>

            <div className="dashboard-layout">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="card">
                        <header style={{ marginBottom: '3rem' }}>
                            <span className="section-label">Active role</span>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{job.title}</h1>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <span className="status-pill status-shortlisted">Full-time</span>
                                <span className="text-muted" style={{ fontSize: '0.9rem' }}>Posted on {new Date(job.createdAt).toLocaleDateString()}</span>
                            </div>
                        </header>

                        <div style={{ marginBottom: '4rem' }}>
                            <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <FileText size={18} className="text-brand" /> The Opportunity
                            </h3>
                            <p className="text-muted" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{job.description}</p>
                        </div>

                        <div>
                            <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <Target size={18} className="text-brand" /> Evaluation Focus
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                                {job.requiredSkills.map((s, i) => (
                                    <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                        <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Weight: {s.weight}</div>
                                        <div style={{ fontWeight: 700 }}>{s.skill}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="card" style={{ position: 'sticky', top: '2rem' }}>
                        <h2 className="mb-4">Apply for role</h2>
                        <p className="text-muted" style={{ marginBottom: '2.5rem' }}>Submit your resume for an instant screening assessment.</p>

                        <form onSubmit={handleApply}>
                            <div
                                onClick={() => document.getElementById('resume-file').click()}
                                style={{
                                    border: '2px dashed var(--border)',
                                    borderRadius: '16px',
                                    padding: '3rem 1.5rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    background: file ? 'rgba(79, 70, 229, 0.05)' : 'transparent',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <input id="resume-file" type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} hidden />
                                <UploadCloud size={32} className={file ? 'text-brand' : 'text-muted'} style={{ marginBottom: '1rem' }} />
                                {file ? (
                                    <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{file.name}</p>
                                ) : (
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Click or drop your resume (PDF)</p>
                                )}
                            </div>

                            <button type="submit" className="btn btn-primary" disabled={uploading || !file} style={{ width: '100%', marginTop: '2rem', height: '56px' }}>
                                {uploading ? 'Processing resume...' : 'Submit Application'}
                            </button>

                            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                                <ShieldCheck size={14} /> <span>Encrypted & secure processing</span>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default JobDetails;
