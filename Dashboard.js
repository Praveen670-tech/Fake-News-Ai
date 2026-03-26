import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ user }) {
    const navigate = useNavigate();

    return (
        <div className="dashboard-container">
            <div className="dashboard-welcome">
                <div>
                    <h1>Welcome to Fake News AI Detection Platform</h1>
                    {user && <p>Hello, <strong>{user.username}</strong>! 👋</p>}
                </div>
                <div className="amd-logo">
                    <img src="/img/amd-logo.png" alt="AMD" />
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <div className="card-icon">📰</div>
                    <h3>Analyze News Article</h3>
                    <p>Submit articles and get AI-powered analysis to detect potential fake news.</p>
                    <button className="card-button" onClick={() => navigate('/analyze')}>Analyze Now</button>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">📊</div>
                    <h3>View Analytics</h3>
                    <p>Track your analysis history and view detailed reports about verified content.</p>
                    <button className="card-button" onClick={() => navigate('/reports')}>View Reports</button>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">🛡️</div>
                    <h3>Learn More</h3>
                    <p>Understand how our AI models work and the techniques behind fake news detection.</p>
                    <button className="card-button" onClick={() => navigate('/learn')}>Learn</button>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">⚙️</div>
                    <h3>Settings</h3>
                    <p>Manage your account preferences and notification settings.</p>
                    <button className="card-button" onClick={() => navigate('/settings')}>Configure</button>
                </div>
            </div>

            <div className="dashboard-info">
                <h2>How It Works</h2>
                <div className="info-grid">
                    <div className="info-item">
                        <span className="step-number">1</span>
                        <h4>Submit Content</h4>
                        <p>Share the news article or text you want to verify</p>
                    </div>
                    <div className="info-item">
                        <span className="step-number">2</span>
                        <h4>AI Analysis</h4>
                        <p>Our AI analyzes the content using advanced models</p>
                    </div>
                    <div className="info-item">
                        <span className="step-number">3</span>
                        <h4>Get Results</h4>
                        <p>Receive detailed analysis with confidence scores</p>
                    </div>
                    <div className="info-item">
                        <span className="step-number">4</span>
                        <h4>Take Action</h4>
                        <p>Share results and educate others about misinformation</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
