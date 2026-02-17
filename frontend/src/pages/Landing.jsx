import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Target, ArrowRight, MousePointer2, Shield, Layers } from 'lucide-react';

const Landing = () => {
    return (
        <div className="landing-page">
            <div className="site-bg"></div>

            {/* Hero Section */}
            <section className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto' }}
                >
                    <span className="section-label">Recruitment, refined.</span>
                    <h1 className="mb-4">Hiring shouldn’t be a <br /><span className="text-brand">guessing game.</span></h1>
                    <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '640px', margin: '1.5rem auto 3rem' }}>
                        We help teams cut through thousands of resumes to find the people who actually fit your culture and your stack. No fluff, just candidates who can do the job.
                    </p>
                    <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                            Start Hiring <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                            Browse Open Roles
                        </Link>
                    </div>
                </motion.div>

                {/* Visual Anchor */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="card"
                    style={{ marginTop: '5rem', background: 'rgba(15, 22, 19, 0.4)', padding: '4rem', textAlign: 'center' }}
                >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '4rem' }}>
                        <div>
                            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }} className="brand-font">40h</h2>
                            <p className="text-muted">Saved per hiring cycle</p>
                        </div>
                        <div>
                            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }} className="brand-font">1.2s</h2>
                            <p className="text-muted">To scan a PDF resume</p>
                        </div>
                        <div>
                            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }} className="brand-font">100%</h2>
                            <p className="text-muted">Privacy-focused data</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Why ATS Section */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div style={{ marginBottom: '5rem', textAlign: 'center' }}>
                    <h2 className="mb-4">Designed for the way you work</h2>
                    <p className="text-muted">A simple, powerful toolkit that respects your time.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                    {[
                        { icon: <Target className="text-brand" />, title: "Precision Filtering", desc: "Don't just look for keywords. Our system understands skill weighting and experience depth." },
                        { icon: <MousePointer2 className="text-brand" />, title: "One-Click Shortlist", desc: "Review candidates with all the heavy lifting already done. Download, shortlist, or reject in one tap." },
                        { icon: <Layers className="text-brand" />, title: "Team Isolation", desc: "Keep your hiring pipelines clean. HR managers only see the roles they are actually managing." }
                    ].map((feature, i) => (
                        <div key={i} className="card">
                            <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                            <h3 className="mb-4">{feature.title}</h3>
                            <p className="text-muted">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Human Proof Section */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div className="card" style={{ background: 'linear-gradient(135deg, var(--brand), var(--brand-dark))', textAlign: 'center', padding: '5rem 3rem' }}>
                    <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Ready to build your dream team?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        Join hundreds of hiring managers who have stopped scrolling and started hiring.
                    </p>
                    <Link to="/register" className="btn" style={{ background: 'white', color: 'var(--brand)', padding: '1rem 3rem' }}>
                        Sign up for free
                    </Link>
                </div>
            </section>

            <footer className="footer container">
                <div style={{ marginBottom: '3rem' }}>
                    <div className="logo" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <span className="brand-font">ATS Pro</span>
                    </div>
                    <p className="text-muted">Simplifying recruitment since 2026.</p>
                </div>
                <div className="footer-copy">
                    &copy; 2026 Crafted with care by the ATS team.
                </div>
            </footer>
        </div>
    );
};

export default Landing;
