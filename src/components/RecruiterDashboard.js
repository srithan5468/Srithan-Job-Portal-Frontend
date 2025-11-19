// src/components/RecruiterDashboard.js
import React, { useState, useEffect } from 'react';
import RecruiterService from '../services/RecruiterService';
import JobCreationForm from './JobCreationForm'; // Re-use the Job Creation Form here

const RecruiterDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch applications submitted for the recruiter's jobs
        RecruiterService.getApplications()
            .then(response => {
                setApplications(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError("Failed to fetch applications. Check network or server logs.");
                setLoading(false);
                console.error("Application Fetch Error:", err);
            });
    }, []);

    if (loading) {
        return <h3>Loading Applications...</h3>;
    }

    return (
        <div className="recruiter-tools">
            <JobCreationForm /> 
            
            <hr style={{margin: '30px 0'}} />
            
            <h3>Applications for Your Posted Jobs ({applications.length})</h3>

            {error && <p style={{color: 'red'}}>{error}</p>}

            {applications.length === 0 ? (
                <p>No applications have been submitted for your jobs yet.</p>
            ) : (
                <div style={{ display: 'grid', gap: '20px' }}>
                    {applications.map(app => (
                        <div key={app.id} style={{ border: '1px dashed #555', padding: '15px', borderRadius: '5px' }}>
                            <p><strong>Application ID:</strong> {app.id}</p>
                            <p><strong>Job ID:</strong> {app.jobId}</p>
                            <p><strong>Applicant User ID:</strong> {app.userId}</p>
                            <p><strong>Resume URL:</strong> <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer">{app.resumeUrl}</a></p>
                            {/* Note: In a real app, you would fetch job title and applicant name here */}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default RecruiterDashboard;