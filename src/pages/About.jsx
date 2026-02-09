import React from 'react';
import { Helmet } from 'react-helmet-async';
import aboutData from '../data/about.json';
import companyData from '../data/company.json';
import '../styles/Pages.css';


const About = () => {
    return (
        <div className="page-container animate-fade-in">
            <Helmet>
                <title>{aboutData.title} | {companyData.name}</title>
            </Helmet>

            <header className="page-header animate-slide-up">
                <h1 className="page-title">{aboutData.title}</h1>
                <h2 className="page-subtitle">{aboutData.subtitle}</h2>
            </header>

            <div className="content-card animate-slide-up delay-1">
                <div style={{ fontSize: '1.2rem', color: 'var(--text-main)', lineHeight: '1.8' }}>
                    <p>{aboutData.content}</p>
                    <div style={{
                        margin: '2rem 0',
                        padding: '2rem',
                        background: 'rgba(37, 99, 235, 0.1)',
                        borderRadius: '16px',
                        borderLeft: '4px solid var(--primary-color)'
                    }}>
                        <p style={{ fontStyle: 'italic', margin: 0 }}>{aboutData.expertise}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default About;
