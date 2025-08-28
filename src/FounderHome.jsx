import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBot from './ChatBot';
import About from './About';
import Contact from './Contact';
import Profile from './Profile';

const FounderHome = () => {
    const [activeSection, setActiveSection] = useState('home');
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('currentUser');
        navigate('/');
    };

    const navItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'chatbot', label: 'ChatBot', icon: '🤖' },
        { id: 'about', label: 'About', icon: 'ℹ️' },
        { id: 'contact', label: 'Contact', icon: '📞' },
        { id: 'profile', label: 'Profile', icon: '👤' }
    ];

    const renderMainContent = () => {
        switch (activeSection) {
            case 'home':
                return <WelcomeSection currentUser={currentUser} setActiveSection={setActiveSection} />;
            case 'chatbot':
                return <ChatBot />;
            case 'about':
                return <About />;
            case 'contact':
                return <Contact />;
            case 'profile':
                return <Profile currentUser={currentUser} />;
            default:
                return <WelcomeSection currentUser={currentUser} setActiveSection={setActiveSection} />;
        }
    };

    return (
        <div className="founder-home">
            {/* Header */}
            <header className="header">
                <div className="header-content">
                    <div className="logo-section">
                        <h1 className="company-name">
                            <span className="logo-icon">⚡</span>
                            FounderForge
                        </h1>
                        <p className="company-tagline">Forge Your Vision</p>
                    </div>

                    <nav className="navigation">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                                onClick={() => setActiveSection(item.id)}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span className="nav-label">{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="header-actions">
                        <div className="user-info">
                            <span className="user-greeting">Hello, {currentUser.username?.split(' ')[0] || 'Founder'}!</span>
                            <span className="user-role">🚀 Founder</span>
                        </div>
                        <button className="logout-btn" onClick={handleLogout}>
                            <span>🚪</span>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {renderMainContent()}
            </main>
        </div>
    );
};

// Welcome Section Component
const WelcomeSection = ({ currentUser, setActiveSection }) => {
    const currentHour = new Date().getHours();
    const getGreeting = () => {
        if (currentHour < 12) return 'Good Morning';
        if (currentHour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const userName = currentUser.username || 'Founder';
    const firstName = userName.split(' ')[0];

    return (
        <div className="welcome-section">
            <div className="welcome-content">
                <div className="welcome-header">
                    <h2 className="welcome-title">
                        {getGreeting()}, {firstName}! 👋
                    </h2>
                    <p className="welcome-subtitle">
                        Ready to forge your next big idea? Let's turn your vision into reality.
                    </p>
                </div>

                <div className="welcome-stats">
                    <div className="stat-card">
                        <div className="stat-icon">📈</div>
                        <div className="stat-content">
                            <h3>Projects</h3>
                            <p>Start building</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">💡</div>
                        <div className="stat-content">
                            <h3>Ideas</h3>
                            <p>Brainstorm freely</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">🎯</div>
                        <div className="stat-content">
                            <h3>Goals</h3>
                            <p>Track progress</p>
                        </div>
                    </div>
                </div>

                <div className="action-buttons">
                    <button
                        className="primary-action-btn"
                        onClick={() => setActiveSection('chatbot')}
                    >
                        <span className="btn-icon">🤖</span>
                        <div className="btn-content">
                            <h3>AI Assistant</h3>
                            <p>Get instant help and guidance</p>
                        </div>
                        <span className="btn-arrow">→</span>
                    </button>

                    <button
                        className="secondary-action-btn"
                        onClick={() => setActiveSection('profile')}
                    >
                        <span className="btn-icon">👤</span>
                        <div className="btn-content">
                            <h3>Your Profile</h3>
                            <p>Manage your account settings</p>
                        </div>
                        <span className="btn-arrow">→</span>
                    </button>
                </div>

                <div className="quick-links">
                    <h3>Quick Actions</h3>
                    <div className="quick-link-grid">
                        <button
                            className="quick-link"
                            onClick={() => setActiveSection('about')}
                        >
                            <span>ℹ️</span>
                            Learn More
                        </button>
                        <button
                            className="quick-link"
                            onClick={() => setActiveSection('contact')}
                        >
                            <span>📞</span>
                            Get Support
                        </button>
                        <button className="quick-link">
                            <span>📊</span>
                            Analytics
                        </button>
                        <button className="quick-link">
                            <span>⚙️</span>
                            Settings
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FounderHome;
