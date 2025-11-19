// src/components/Profile.js
import React, { useState, useEffect } from 'react';
import ProfileService from '../services/ProfileService';
import RecruiterDashboard from './RecruiterDashboard';
import { Link } from 'react-router-dom'; 

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch user data when the component mounts
        ProfileService.getUserProfile()
            .then(response => {
                setUser(response.data); // response.data is the User object
                setLoading(false);
            })
            .catch(err => {
                setError("Failed to load user profile. Token expired or invalid.");
                setLoading(false);
                console.error("Profile Fetch Error:", err);
            });
    }, []);

    if (loading) {
        return <div className="main-content-area"><h2>Loading User Dashboard...</h2></div>;
    }

    if (error) {
        return <div className="main-content-area"><h2 className="message-error">{error}</h2></div>;
    }
    
    // Display dashboard based on role
    return (
        <div className="main-content-area"> {/* Use the site's main content wrapper */}
            
            <h2 style={{ marginBottom: '5px' }}>Welcome, {user.name}!</h2>
            <h3 style={{ fontSize: '18px', color: '#666' }}>Your Role: {user.role}</h3>
            
            {/* Recruiter/Admin View */}
            {(user.role === 'RECRUITER' || user.role === 'ADMIN') && (
                <RecruiterDashboard /> 
            )}

            {/* Job Seeker View */}
            {user.role === 'JOB_SEEKER' && (
                // ✅ APPLY: Use the dashboard-panel and job-seeker-dashboard classes for visual appeal
                <div className="dashboard-panel job-seeker-dashboard">
                    <p>Welcome to your personalized Job Search Dashboard. Click below to start applying!</p>
                    
                    <Link to="/jobs" className="primary-button" style={{ 
                        // The primary-button class handles most of the styling now!
                        textDecoration: 'none',
                        fontSize: '18px',
                        padding: '12px 30px'
                    }}>
                        Start Searching Jobs 🔎
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Profile;