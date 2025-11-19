// src/services/RecruiterService.js
import api from '../api'; 

const getApplications = () => {
    // Uses the secure API instance to fetch applications.
    // The recruiter's ID is automatically derived from the attached JWT token.
    return api.get('/recruiter/applications'); 
};

const RecruiterService = {
    getApplications,
};

export default RecruiterService;