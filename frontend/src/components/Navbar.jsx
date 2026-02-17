import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="container nav">
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h1 style={{
                    margin: 0,
                    fontSize: '1.5rem',
                    background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 700
                }}>
                    ATS Resume Pro
                </h1>
            </Link>
            <div className="nav-links">
                {user ? (
                    <>
                        {user.role === 'admin' ? (
                            <Link to="/admin">
                                <LayoutDashboard size={18} /> Admin Dashboard
                            </Link>
                        ) : (
                            <Link to="/dashboard">
                                <LayoutDashboard size={18} /> My Dashboard
                            </Link>
                        )}
                        <button
                            onClick={logout}
                            style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                color: 'var(--text-muted)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255, 255, 255, 0.1)'
                            }}
                        >
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">
                            <button className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
                                Get Started
                            </button>
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
