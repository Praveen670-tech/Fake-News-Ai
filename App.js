import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import NewsAnalysis from './pages/NewsAnalysis';
import Reports from './pages/Reports';
import Learn from './pages/Learn';
import Settings from './pages/Settings';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        // Check if user is already logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
            setIsAuthenticated(true);
            const userObj = JSON.parse(userData);
            setUser(userObj);
            setIsAdmin(userObj.roles && userObj.roles.some(role => role.name === 'ADMIN'));
        }
    }, []);

    const handleLogin = (userData, token) => {
        setIsAuthenticated(true);
        setUser(userData);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setIsAdmin(userData.roles && userData.roles.some(role => role.name === 'ADMIN'));
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <Router>
            <div className="App">
                <Navbar isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route
                            path="/login"
                            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />}
                        />
                        <Route
                            path="/signup"
                            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup onSignup={handleLogin} />}
                        />
                        <Route
                            path="/dashboard"
                            element={isAuthenticated ? <Dashboard user={user} /> : <Navigate to="/login" />}
                        />
                        <Route
                            path="/analyze"
                            element={isAuthenticated ? <NewsAnalysis user={user} /> : <Navigate to="/login" />}
                        />
                        <Route
                            path="/reports"
                            element={isAuthenticated ? <Reports user={user} /> : <Navigate to="/login" />}
                        />
                        <Route
                            path="/learn"
                            element={<Learn />}
                        />
                        <Route
                            path="/settings"
                            element={isAuthenticated ? <Settings user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
                        />
                        {isAdmin && (
                            <Route
                                path="/admin"
                                element={<AdminPanel user={user} />}
                            />
                        )}
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
