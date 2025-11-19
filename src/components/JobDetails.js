// src/components/JobDetails.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import JobService from '../services/JobService';
import ProfileService from '../services/ProfileService';

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [resumeUrl, setResumeUrl] = useState('');
    const [isJobSeeker, setIsJobSeeker] = useState(false);

    useEffect(() => {
        // 1. Check if user is a Job Seeker (to display the Apply button)
        ProfileService.getUserProfile()
            .then(res => {
                if (res.data.role === 'JOB_SEEKER') {
                    setIsJobSeeker(true);
                }
            })
            .catch(() => { /* User not logged in or token invalid */ });

        // 2. Fetch job details
        JobService.getJobById(id)
            .then(response => {
                setJob(response.data);
                setLoading(false);
            })
            .catch(err => {
                setMessage("Failed to load job details.");
                setLoading(false);
                console.error("Details Fetch Error:", err);
            });
    }, [id]);

    const handleApply = async (e) => {
        e.preventDefault();
        setMessage('Submitting application...');
        if (!resumeUrl) {
            setMessage('Please enter a resume URL.');
            return;
        }

        try {
            await JobService.applyForJob(id, resumeUrl);
            setMessage('Application submitted successfully!');
            setTimeout(() => navigate('/jobs'), 2000); 
        } catch (error) {
            setMessage('Application failed. Are you logged in as a Job Seeker?');
            console.error("Apply Error:", error);
        }
    };

    if (loading) {
        return <div className="main-content-area"><h2>Loading Job Details...</h2></div>;
    }

    if (!job) {
        return <div className="main-content-area"><h2>Job not found or failed to load.</h2></div>;
    }

    return (
        <div className="main-content-area">
            <div className="job-card" style={{ maxWidth: '800px', margin: '20px auto' }}>
                <h2 style={{ color: '#1A2B42', fontSize: '28px' }}>{job.title}</h2>
                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Salary:</strong> {job.salary}</p>
                <p style={{ color: '#555' }}><strong>Description:</strong> {job.description}</p>
                <p style={{ color: '#999', fontSize: '12px' }}>Job Posted by Recruiter ID: {job.recruiterId}</p>

                <hr style={{ margin: '20px 0' }} />

                {isJobSeeker ? (
                    <form onSubmit={handleApply} style={{ textAlign: 'left' }}>
                        <h4 style={{ color: '#1A2B42', marginBottom: '15px' }}>Apply for this Job</h4>
                        
                        <input
                            type="url"
                            placeholder="Paste your Resume URL here"
                            value={resumeUrl}
                            onChange={(e) => setResumeUrl(e.target.value)}
                            required
                            // Applying standard input styling with margin-bottom for space
                            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #E0E0E0', marginBottom: '15px' }} 
                        />
                        
                        {/* ✅ NEW: Container to center the button */}
                        <div className="text-center" style={{ marginTop: '10px' }}>
                            <button type="submit" className="primary-button">Apply Now</button>
                        </div>
                        
                        {/* Use message classes */}
                        {message && <p className={message.includes('success') ? 'message-success' : 'message-error'}>{message}</p>}
                    </form>
                ) : (
                    <p className="message-error">Login as a Job Seeker to apply.</p>
                )}
            </div>
        </div>
    );
};

export default JobDetails;