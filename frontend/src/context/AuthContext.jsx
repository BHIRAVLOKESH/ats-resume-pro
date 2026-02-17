import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const navigate = useNavigate();

    const login = async (email, password) => {
        try {
            const response = await axios.post('/api/auth/login', { email, password });
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate(response.data.role === 'admin' ? '/admin' : '/dashboard');
        } catch (error) {
            const message = error.response?.data?.message || 'Connection error with server';
            throw message;
        }
    };

    const register = async (name, email, password, role, phone) => {
        try {
            const response = await axios.post('/api/auth/register', { name, email, password, role, phone });
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate(response.data.role === 'admin' ? '/admin' : '/dashboard');
        } catch (error) {
            const message = error.response?.data?.message || 'Connection error with server';
            throw message;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

