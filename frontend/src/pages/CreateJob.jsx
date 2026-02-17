import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, X, Save, Briefcase, FileText, Target, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const CreateJob = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [skills, setSkills] = useState([{ skill: '', weight: 10 }]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const addSkill = () => setSkills([...skills, { skill: '', weight: 10 }]);
    const removeSkill = (index) => setSkills(skills.filter((_, i) => i !== index));

    const handleSkillChange = (index, field, value) => {
        const newSkills = [...skills];
        newSkills[index][field] = field === 'weight' ? Number(value) : value;
        setSkills(newSkills);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('/api/jobs', { title, description, requiredSkills: skills }, config);
            navigate('/admin');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '6rem' }}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '800px', margin: '0 auto' }}>
                <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <span className="section-label">Inventory management</span>
                    <h1>Create Job Offering</h1>
                    <p className="text-muted">Define the requirements for your next team member.</p>
                </header>

                <form onSubmit={handleSubmit} className="card">
                    <div className="form-field">
                        <label className="label">Professional Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Lead Product Engineer"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="label">Role Description</label>
                        <textarea
                            rows="6"
                            placeholder="Detail the day-to-day impact and core responsibilities..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div style={{ marginTop: '4rem', marginBottom: '4rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <Target size={18} className="text-brand" />
                                <h3 style={{ margin: 0 }}>Required Capabilities</h3>
                            </div>
                            <button type="button" onClick={addSkill} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                                <Plus size={16} /> Add line
                            </button>
                        </div>

                        <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.015)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                            {skills.map((s, idx) => (
                                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 100px 48px', gap: '1rem', marginBottom: idx === skills.length - 1 ? 0 : '1rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Skill"
                                        value={s.skill}
                                        onChange={(e) => handleSkillChange(idx, 'skill', e.target.value)}
                                        required
                                    />
                                    <input
                                        type="number"
                                        placeholder="Wt"
                                        value={s.weight}
                                        onChange={(e) => handleSkillChange(idx, 'weight', e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeSkill(idx)}
                                        className="btn-secondary"
                                        style={{ color: 'var(--accent-error)', padding: 0, width: '48px' }}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                            <AlertCircle size={14} /> <span>Weightage determines the priority of each skill in the match assessment.</span>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', height: '60px' }}>
                        {loading ? 'Publishing...' : 'Launch Job Posting'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default CreateJob;
