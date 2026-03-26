import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Settings.css';

function Settings({ user, onLogout }) {
    const [username, setUsername] = useState(user?.username || '');
    const [email, setEmail] = useState(user?.email || '');
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const navigate = useNavigate();

    useEffect(() => {
        document.body.dataset.theme = theme;
    }, [theme]);

    const handleSave = () => {
        // persist simple preferences
        localStorage.setItem('theme', theme);
        const stored = JSON.parse(localStorage.getItem('user') || '{}');
        stored.username = username; stored.email = email;
        localStorage.setItem('user', JSON.stringify(stored));
        alert('Preferences saved');
    };

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <div className="settings-container">
            <h1>Settings</h1>

            <div className="settings-card">
                <h3>Account Details</h3>
                <label>Username</label>
                <input value={username} onChange={e => setUsername(e.target.value)} />
                <label>Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} />
                <label>New Password (optional)</label>
                <input type="password" placeholder="Enter a new password" />
            </div>

            <div className="settings-card">
                <h3>Theme</h3>
                <div className="theme-row">
                    <label>
                        <input type="radio" checked={theme === 'light'} onChange={() => setTheme('light')} /> Light
                    </label>
                    <label>
                        <input type="radio" checked={theme === 'dark'} onChange={() => setTheme('dark')} /> Dark
                    </label>
                </div>
            </div>

            <div className="settings-actions">
                <button className="save" onClick={handleSave}>Save Preferences</button>
                <button className="logout" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
}

export default Settings;
