// src/components/JobListing.js
import React, { useState, useEffect } from 'react';
import JobService from '../services/JobService';
import { Link } from 'react-router-dom'; // Import Link for future navigation

const JobListing = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch jobs when the component mounts
        JobService.getAllJobs()
            .then(response => {
                setJobs(response.data); // response.data is the array of Job objects
                setLoading(false);
            })
            .catch(err => {
                setError("Failed to fetch job listings.");
                setLoading(false);
                console.error("Job Fetch Error:", err);
            });
    }, []);

    if (loading) {
        return <h2 style={{ padding: '20px' }}>Loading Job Listings...</h2>;
    }

    if (error) {
        return <h2 style={{ padding: '20px', color: 'red' }}>{error}</h2>;
    }
    
    if (jobs.length === 0) {
        return <h2 style={{ padding: '20px' }}>No jobs available at this time.</h2>;
    }

    return (
        <div style={{ padding: '20px' }}> {/* Outer container */}
            <h2 style={{ color: '#122340' }}>Current Job Openings ({jobs.length})</h2>
            
            {/* Grid layout to display the job cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
                {jobs.map(job => (
                    // ✅ Applying the custom job-card class
                    <div key={job.id} className="job-card"> 
                        {/* h3 will automatically pick up the job-card h3 style */}
                        <h3>{job.title}</h3>
                        
                        {/* Using the standard body text color defined in index.css */}
                        <p><strong>Company:</strong> {job.company}</p>
                        <p><strong>Salary:</strong> {job.salary}</p>
                        
                        {/* ✅ Applying the custom primary-button class and linking to JobDetails */}
                        <Link to={`/jobs/${job.id}`}>
                            <button className="primary-button">View Details</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobListing;