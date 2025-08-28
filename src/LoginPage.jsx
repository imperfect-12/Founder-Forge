import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Move this function OUTSIDE the component to fix the React Hook warning
const initializeUserDatabase = () => {
    const existingUsers = localStorage.getItem('userDatabase');
    if (!existingUsers) {
        const defaultUsers = [
            {
                username: 'Demo User',
                useremail: 'user123@mail.com',
                userpassword: 'user@123',
                userrole: 'founder',
                id: Date.now() + Math.random().toString(36).substr(2, 9),
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('userDatabase', JSON.stringify(defaultUsers));
    }
};

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        useremail: '',
        userpassword: '',
        userrole: 'analyst' // default role
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Role options
    const roleOptions = [
        { value: 'founder', label: 'Founder', icon: '🚀', description: 'Build and lead startups' },
        { value: 'analyst', label: 'Analyst', icon: '📊', description: 'Research and analyze data' },
        { value: 'investor', label: 'Investor', icon: '💰', description: 'Fund and support ventures' }
    ];

    // Initialize user database with demo user - NO WARNING NOW
    useEffect(() => {
        initializeUserDatabase();
    }, []);

    const generateUserId = () => {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    };

    const getUserDatabase = () => {
        const users = localStorage.getItem('userDatabase');
        return users ? JSON.parse(users) : [];
    };

    const addUserToDatabase = (userData) => {
        const users = getUserDatabase();
        const newUser = {
            ...userData,
            id: generateUserId(),
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        localStorage.setItem('userDatabase', JSON.stringify(users));
        return newUser;
    };

    const findUserByEmail = (email) => {
        const users = getUserDatabase();
        return users.find(user => user.useremail.toLowerCase() === email.toLowerCase());
    };

    const validateUser = (email, password) => {
        const user = findUserByEmail(email);
        return user && user.userpassword === password ? user : null;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear messages when user starts typing
        if (error) setError('');
        if (success) setSuccess('');
    };

    const handleRoleSelect = (role) => {
        setFormData(prev => ({
            ...prev,
            userrole: role
        }));
        if (error) setError('');
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 6;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setSuccess('');

        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (isSignUp) {
            // Handle signup logic
            const { username, useremail, userpassword, userrole } = formData;

            // Validation
            if (!username.trim()) {
                setError('Please enter your full name');
                setIsLoading(false);
                return;
            }

            if (!validateEmail(useremail)) {
                setError('Please enter a valid email address');
                setIsLoading(false);
                return;
            }

            if (!validatePassword(userpassword)) {
                setError('Password must be at least 6 characters long');
                setIsLoading(false);
                return;
            }

            if (!userrole) {
                setError('Please select your role');
                setIsLoading(false);
                return;
            }

            // Check if user already exists
            const existingUser = findUserByEmail(useremail);
            if (existingUser) {
                setError('An account with this email already exists');
                setIsLoading(false);
                return;
            }

            // Add new user to database
            const newUser = addUserToDatabase({
                username: username.trim(),
                useremail: useremail.toLowerCase().trim(),
                userpassword: userpassword,
                userrole: userrole
            });

            console.log('New user added:', newUser);

            setSuccess(`Account created successfully as ${roleOptions.find(r => r.value === userrole)?.label}! You can now sign in.`);
            setFormData({ username: '', useremail: '', userpassword: '', userrole: 'analyst' });

            // Auto switch to login mode after successful signup
            setTimeout(() => {
                setIsSignUp(false);
                setSuccess('');
            }, 2500);

        } else {
            // Handle login logic with role-based routing
            const { useremail, userpassword } = formData;

            if (!validateEmail(useremail)) {
                setError('Please enter a valid email address');
                setIsLoading(false);
                return;
            }

            const user = validateUser(useremail, userpassword);

            if (user) {
                // Store user session
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('currentUser', JSON.stringify({
                    id: user.id,
                    username: user.username,
                    useremail: user.useremail,
                    userrole: user.userrole
                }));

                const roleLabel = roleOptions.find(r => r.value === user.userrole)?.label || user.userrole;
                setSuccess(`Welcome back, ${roleLabel}! Redirecting to your dashboard...`);

                // Direct role-based navigation
                setTimeout(() => {
                    switch (user.userrole) {
                        case 'founder':
                            navigate('/founder-home');
                            break;
                        case 'analyst':
                            // For now, redirect to founder-home until AnalystHome is created
                            alert('Analyst dashboard coming soon! Redirecting to founder dashboard for now.');
                            navigate('/founder-home');
                            break;
                        case 'investor':
                            // For now, redirect to founder-home until InvestorHome is created
                            alert('Investor dashboard coming soon! Redirecting to founder dashboard for now.');
                            navigate('/founder-home');
                            break;
                        default:
                            navigate('/founder-home'); // Default fallback
                    }
                }, 1500);
            } else {
                setError('Invalid email or password. Please try again.');
            }
        }

        setIsLoading(false);
    };

    const handleToggleMode = () => {
        setIsSignUp(!isSignUp);
        setFormData({ username: '', useremail: '', userpassword: '', userrole: 'analyst' });
        setError('');
        setSuccess('');
    };

    const handleForgotPassword = () => {
        if (!formData.useremail) {
            setError('Please enter your email address first');
            return;
        }

        const user = findUserByEmail(formData.useremail);
        if (user) {
            alert(`Password reset link sent to ${formData.useremail}!\n(Demo: Your password is "${user.userpassword}")`);
        } else {
            setError('No account found with this email address');
        }
    };

    const handleShowAllUsers = () => {
        const users = getUserDatabase();
        const usersByRole = users.reduce((acc, user) => {
            acc[user.userrole] = (acc[user.userrole] || 0) + 1;
            return acc;
        }, {});

        console.log('All registered users:', users);
        console.log('Users by role:', usersByRole);

        let roleStats = Object.entries(usersByRole)
            .map(([role, count]) => `${roleOptions.find(r => r.value === role)?.label || role}: ${count}`)
            .join('\n');

        alert(`Total registered users: ${users.length}\n\nBy Role:\n${roleStats}\n\nCheck console for detailed information`);
    };

    return (
        <div className={`landing-container ${isSignUp ? 'signup-mode' : ''}`}>
            {/* Login/Signup Panel */}
            <div className="form-container">
                <div className="form-content">
                    <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="success-message">
                            {success}
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        {isSignUp && (
                            <>
                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Full Name"
                                    className="form-input"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    autoCorrect='off'
                                    required
                                />

                                {/* Role Selection */}
                                <div className="role-selection">
                                    <label className="role-label">Choose your role:</label>
                                    <div className="role-options">
                                        {roleOptions.map((role) => (
                                            <div
                                                key={role.value}
                                                className={`role-option ${formData.userrole === role.value ? 'selected' : ''}`}
                                                onClick={() => handleRoleSelect(role.value)}
                                            >
                                                <div className="role-icon">{role.icon}</div>
                                                <div className="role-info">
                                                    <div className="role-name">{role.label}</div>
                                                    <div className="role-desc">{role.description}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        <input
                            type="email"
                            name="useremail"
                            placeholder="Email Address"
                            className="form-input"
                            value={formData.useremail}
                            onChange={handleInputChange}
                            autoCorrect='off'
                            required
                        />

                        <input
                            type="password"
                            name="userpassword"
                            placeholder="Password"
                            className="form-input"
                            value={formData.userpassword}
                            onChange={handleInputChange}
                            autoCorrect='off'
                            required
                        />

                        <button
                            type="submit"
                            className={`submit-btn ${isLoading ? 'loading' : ''}`}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="loading-spinner"></span>
                            ) : (
                                isSignUp ? 'Create Account' : 'Sign In'
                            )}
                        </button>
                    </form>

                    <div className="form-options">
                        {!isSignUp ? (
                            <>
                                <button
                                    type="button"
                                    className="link-btn forgot-btn"
                                    onClick={handleForgotPassword}
                                >
                                    Forgot Password?
                                </button>
                                <button
                                    type="button"
                                    className="link-btn toggle-btn"
                                    onClick={handleToggleMode}
                                >
                                    Create New Account
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                className="link-btn toggle-btn"
                                onClick={handleToggleMode}
                            >
                                Already have an account? Sign In
                            </button>
                        )}
                    </div>

                    {/* Demo credentials and debug info */}
                    {!isSignUp && (
                        <div className="demo-section">
                            <div className="demo-credentials">
                                <small>
                                    <strong>Demo Credentials:</strong><br />
                                    Email: user123@mail.com<br />
                                    Password: user@123<br />
                                    Role: Founder
                                </small>
                            </div>

                            <button
                                type="button"
                                className="debug-btn"
                                onClick={handleShowAllUsers}
                            >
                                Show User Statistics
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Intro Panel */}
            <div className="intro-container">
                <div className="intro-content">
                    <h1>Join Our Community</h1>
                    <p>
                        Whether you're a founder building the next big thing, an analyst
                        diving deep into data, or an investor seeking opportunities -
                        our platform connects ambitious professionals.
                    </p>
                    <div className="intro-features">
                        <div className="feature">🚀 For Founders</div>
                        <div className="feature">📊 For Analysts</div>
                        <div className="feature">💰 For Investors</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
