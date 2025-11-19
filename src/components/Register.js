// src/components/Register.js
import React, { useState } from 'react';
import AuthService from '../services/AuthService';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'JOB_SEEKER' // Default role for registration
    });
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate(); 

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage('Registering...');
        setIsSuccess(false);

        try {
            await AuthService.register(
                formData.name,
                formData.email,
                formData.password,
                formData.role
            );
            
            setMessage('Registration successful! Redirecting to login...');
            setIsSuccess(true);
            setTimeout(() => navigate('/'), 2000); 

        } catch (error) {
            const resMessage = error.response?.data?.message || error.message || 'An unexpected error occurred.';
            // If backend returns a simple error string (e.g., duplicate email)
            if (error.response && typeof error.response.data === 'string') {
                 setMessage(`Registration Failed: ${error.response.data}`);
            } else {
                setMessage(`Registration Failed: ${resMessage}`);
            }
            setIsSuccess(false);
        }
    };

    return (
        // ✅ APPLY AUTH-CONTAINER CLASS
        <div className="auth-container">
            <h3 style={{ color: '#122340', fontSize: '24px', marginBottom: '25px' }}>
                Create a New Account
            </h3>
            
            {/* ✅ APPLY AUTH-FORM CLASS */}
            <form onSubmit={handleRegister} className="auth-form">
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Create Password" value={formData.password} onChange={handleChange} required />
                
                {/* Style the select box like an input */}
                <select name="role" value={formData.role} onChange={handleChange} style={{ marginBottom: '15px', padding: '10px' }}>
                    <option value="JOB_SEEKER">I am a Job Seeker</option>
                    <option value="RECRUITER">I am a Recruiter</option>
                </select>

                {/* ✅ APPLY PRIMARY-BUTTON CLASS */}
                <button type="submit" className="primary-button">Register Account</button>
            </form>

            {message && (
                <div style={{ marginTop: '15px', color: isSuccess ? 'green' : 'red' }}>
                    {message}
                </div>
            )}
            
            <p style={{ marginTop: '20px', fontSize: '14px' }}>
                Already have an account? <Link to="/" style={{ color: '#0077B6' }}>Login here</Link>
            </p>
        </div>
    );
};

export default Register;