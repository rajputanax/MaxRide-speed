import React from 'react';
import '../index.css';
import AboutPage from './components/About.jsx';
import Footer from '../components/Footer.jsx';
import { Link  } from "react-router-dom";
export default function LandingPage() {
    return (
        
         <>
        
          <div className="landing-container mb-[40px ]">
            {/* Background Orbs */}
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>

            {/* Glass Navbar */}
            <nav className="navbar">
                <div className="navbar-logo">
                    MaxRide<span className="dot">.</span>
                </div>
                <div className="navbar-links">
                    <Link to="/user/login" className="nav-link">Log in</Link>
                    <a href="/user/register" className="nav-btn">Sign up</a>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="hero w-[100%] min-h-[60vh] pb-8">
                <div className="hero-content">
                    <div className="hero-badge">AI-Powered Safety included</div>
                    <h1 className="hero-title">
                        <span>Next-Gen.</span>
                        <span className="highlight">Mobility.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Experience the future of ride-hailing. Lightning-fast matchmaking, zero-touch safety via MediaPipe Vision, and absolutely transparent pricing.
                    </p>
                    <div className="hero-actions">
                        <Link to="/user/request-ride" className="btn-primary">Request a Ride</Link>
                        <Link  to ="/driver/apply-to-drive" className="btn-secondary">Apply to Drive</Link>
                    </div>
                </div>

                {/* Futuristic App UI Mockup */}
                <div className="hero-visual">
                    <div className="mockup-wrapper w-100">
                        <div className="mockup-blur-ring"></div>
                        <div className="mockup-card">
                            <div className="m-header">
                                <div className="m-status">
                                    <div className="pulse-dot"></div>
                                    Searching for drivers...
                                </div>
                            </div>
                            <div className="m-map">
                                <div className="m-route"></div>
                                <div className="m-driver"></div>
                            </div>
                            <div className="m-controls">
                                <div className="m-title">Standard Economy</div>
                                <div className="m-sub">2 mins away • $12.50</div>
                                <div className="m-btn">Confirm Ride</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <AboutPage />
            <Footer />
        </div>
         </>
       
    );
}
