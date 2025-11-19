// src/components/Login.js
import React, { useState } from 'react';
import AuthService from '../services/AuthService';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); 

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            await AuthService.login(email, password);
            
            if (localStorage.getItem('user_token')) {
                setMessage('Login successful! Redirecting to dashboard...');
                navigate('/profile'); 
            } else {
                setMessage('Login failed. Check credentials or token storage.');
            }

        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();
            
            if (error.response && typeof error.response.data === 'string') {
                setMessage(`Login Error: ${error.response.data}`);
            } else {
                setMessage(`Login Error: ${resMessage}`);
            }
            console.error(error);
        }
    };

    return (
        // ✅ APPLY AUTH-CONTAINER CLASS
        <div className="auth-container">
            {/* Title for the form */}
            <h3 style={{ color: '#1A2B42', fontSize: '28px', marginBottom: '25px' }}>
                Sign In to Job Portal
            </h3>
            
            {/* ✅ APPLY AUTH-FORM CLASS */}
            <form onSubmit={handleLogin} className="auth-form">
                <input
                    type="email"
                    id="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    id="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {/* ✅ APPLY PRIMARY-BUTTON CLASS */}
                <button type="submit" className="primary-button">Log In</button>
            </form>

            {/* ✅ Use message classes */}
            {message && (
                <div className={message.includes('successful') ? 'message-success' : 'message-error'}>
                    {message}
                </div>
            )}
             <p style={{ marginTop: '20px', fontSize: '14px' }}>
                Need an account? <Link to="/register">Register Here</Link>
            </p>
        </div>
    );
};

export default Login;