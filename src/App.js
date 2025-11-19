// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, NavLink } from 'react-router-dom';
import Login from './components/Login'; 
import Profile from './components/Profile'; 
import JobListing from './components/JobListing'; 
import JobDetails from './components/JobDetails'; 
import Register from './components/Register'; 
import AuthService from './services/AuthService'; 

// Helper component to house the navigation logic
const MainApp = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('user_token'); 

    const handleLogout = () => {
        AuthService.logout(); 
        navigate('/'); // Redirect to the job listings homepage
    };
    
    // NavLink automatically applies 'active' class
    const getNavLinkClass = ({ isActive }) => isActive ? 'active-link' : '';
    
    // Determine the current path for conditional rendering
    const currentPath = window.location.pathname; // Used for non-NavLink styles

    return (
        <div className="App">
            <header className="app-header"> {/* Apply header class */}
                {/* Logo/Title Link to Jobs Page (Root path is jobs, so link to /) */}
                <NavLink to="/" style={{textDecoration: 'none'}}>
                   <h1 style={{fontSize: '28px', margin: '0', color: '#FFFFFF'}}>Srithan Job Portal</h1> 
                </NavLink>

                <nav>
                    {/* NAV LINKS */}
                    {/* Job Listings: Link to / which renders the JobListing component */}
                    <NavLink to="/" className={getNavLinkClass}>Job Listings</NavLink>
                    
                    {token && (
                        <>
                            {/* PROTECTED LINKS (LOGGED IN) */}
                            <NavLink to="/profile" className={getNavLinkClass}>Dashboard</NavLink>
                            <button 
                                onClick={handleLogout}
                                style={{ padding: '8px 15px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}
                            >
                                Logout
                            </button>
                        </>
                    )}
                    
                    {!token && (
                         // ✅ CORRECTED: Grouping Login and Register links
                         <>
                             <NavLink to="/login" className={getNavLinkClass}>Login</NavLink>
                             <NavLink to="/register" className={getNavLinkClass}>Register</NavLink>
                         </>
                    )}
                </nav>
            </header>
            
            {/* Main content area wrapper - ensures centering and padding */}
            <div className="main-content-area">
                <Routes>
                    {/* HOME PAGE: Job Listings is the root path */}
                    <Route path="/" element={<JobListing />} /> 
                    
                    {/* Public routes */}
                    <Route path="/jobs" element={<JobListing />} /> 
                    <Route path="/jobs/:id" element={<JobDetails />} />
                    <Route path="/login" element={<Login />} /> 
                    <Route path="/register" element={<Register />} /> 
                    
                    {/* Protected route */}
                    <Route path="/profile" element={<Profile />} /> 
                </Routes>
            </div>
        </div>
    );
};


function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}

export default App;