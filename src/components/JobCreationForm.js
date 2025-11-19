// src/components/JobCreationForm.js
import React, { useState } from 'react';
import api from '../api'; // Import your secure API instance

const JobCreationForm = () => {
    // State to hold form data
    const [jobData, setJobData] = useState({
        title: '',
        description: '',
        salary: '',
        company: ''
    });
    // State for status messages
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        setJobData({ ...jobData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Creating job...');
        setIsSuccess(false);

        try {
            // Use api.post; the token is automatically attached by the interceptor
            const response = await api.post('/jobs/create', jobData);
            
            setMessage(`Success! Job "${response.data.title}" created with ID: ${response.data.id}`);
            setIsSuccess(true);
            setJobData({ title: '', description: '', salary: '', company: '' }); // Clear form

        } catch (error) {
            const resMessage =
                (error.response && error.response.data) ||
                error.message ||
                'An unexpected error occurred.';

            // This should ideally only fail if the token is invalid (401) or role is wrong (403),
            // but we display any error here.
            setMessage(`Job Creation Failed: ${resMessage}`);
            setIsSuccess(false);
            console.error("Job Creation Error:", error);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
            <h3>Post a New Job Opening</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '400px' }}>
                <input
                    type="text"
                    name="title"
                    placeholder="Job Title (e.g., Software Engineer)"
                    value={jobData.title}
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="description"
                    placeholder="Job Description"
                    value={jobData.description}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="salary"
                    placeholder="Salary (e.g., 70K - 90K)"
                    value={jobData.salary}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={jobData.company}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Post Job</button>
            </form>

            {/* Display status message */}
            {message && (
                <div style={{ marginTop: '10px', color: isSuccess ? 'green' : 'red' }}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default JobCreationForm;