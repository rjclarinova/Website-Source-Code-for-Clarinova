import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Shield, TrendingUp } from 'lucide-react';
import companyData from '../data/company.json';
import aboutData from '../data/about.json';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <Helmet>
                <title>Home | {companyData.name}</title>
                <meta name="description" content={aboutData.content} />
            </Helmet>

            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        Empowering Investment <br />
                        <span className="text-gradient">Operations Through Technology</span>
                    </h1>
                    <p className="hero-subtitle">
                        Modernize your operating capabilities and navigate the financial landscape with confidence.
                    </p>
                    <div className="hero-actions">
                        <Link to="/contact" className="btn btn-primary">
                            Get Started <ArrowRight size={18} />
                        </Link>
                        <Link to="/about" className="btn btn-outline">
                            Learn More
                        </Link>
                    </div>
                </div>
                <div className="hero-bg-glow"></div>
            </section>

            {/* Expertise Section */}
            <section className="section expertise-section">
                <div className="container">
                    <h2 className="section-title text-center">Platform Expertise</h2>
                    <p className="section-subtitle text-center">
                        Deep expertise in leading investment management platforms.
                    </p>

                    <div className="expertise-grid">
                        {companyData.platforms.map((platform, index) => (
                            <div key={index} className="expertise-card">
                                <CheckCircle size={24} className="icon-check" />
                                <span>{platform}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section className="section features-section">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item">
                            <Shield size={48} className="feature-icon" />
                            <h3>Domain Expertise</h3>
                            <p>Hands-on experience in investment operations and compliance.</p>
                        </div>
                        <div className="feature-item">
                            <TrendingUp size={48} className="feature-icon" />
                            <h3>Strategic Growth</h3>
                            <p>Unlock efficiency and agility through innovative solutions.</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon-wrapper">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3>End-to-End Delivery</h3>
                            <p>From implementation to post-go-live support.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
