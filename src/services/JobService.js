// src/services/JobService.js
import api from '../api'; 

const getAllJobs = () => {
    return api.get('/jobs'); 
};

// ✅ NEW: Function to get a single job by ID
const getJobById = (id) => {
    return api.get(`/jobs/${id}`);
};

// ✅ NEW: Function to apply for a job
const applyForJob = (jobId, resumeUrl) => {
    // Note: The userId is securely derived from the JWT in the backend!
    return api.post(`/apply/${jobId}?resumeUrl=${resumeUrl}`);
};

const JobService = {
    getAllJobs,
    getJobById, // Export the new function
    applyForJob // Export the new function
};

export default JobService;