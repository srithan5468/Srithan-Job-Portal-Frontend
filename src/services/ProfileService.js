// src/services/ProfileService.js
import api from '../api'; 

const getUserProfile = () => {
    // The JWT token is automatically attached by the interceptor in api.js!
    return api.get('/user/me'); 
};

const ProfileService = {
    getUserProfile
};

export default ProfileService;