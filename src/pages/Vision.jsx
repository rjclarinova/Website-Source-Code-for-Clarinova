import React from 'react';
import { Helmet } from 'react-helmet-async';
import visionData from '../data/vision.json';
import companyData from '../data/company.json';
import { Eye } from 'lucide-react';
import '../styles/Pages.css';


const Vision = () => {
    return (
        <div className="page-container animate-fade-in">
            <Helmet>
                <title>{visionData.title} | {companyData.name}</title>
            </Helmet>

            <div className="content-card animate-scale-in" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                <div className="animate-slide-up" style={{ display: 'inline-flex', background: 'rgba(37, 99, 235, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '2rem' }}>
                    <Eye size={48} color="var(--primary-color)" />
                </div>
                <h1 className="page-title animate-slide-up delay-1">{visionData.title}</h1>
                <p className="animate-slide-up delay-2" style={{ fontSize: '1.5rem', lineHeight: '1.6', color: 'var(--text-main)', marginTop: '1.5rem', fontStyle: 'italic' }}>
                    "{visionData.content}"
                </p>
            </div>
        </div>
    );
};


export default Vision;
