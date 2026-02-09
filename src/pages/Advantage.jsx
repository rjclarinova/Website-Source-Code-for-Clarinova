import React from 'react';
import { Helmet } from 'react-helmet-async';
import advantageData from '../data/advantage.json';
import companyData from '../data/company.json';
import { ArrowRightCircle } from 'lucide-react';

const Advantage = () => {
    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <Helmet>
                <title>{advantageData.title} | {companyData.name}</title>
            </Helmet>

            <h1>{advantageData.title}</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '800px' }}>
                {advantageData.description}
            </p>

            <div style={{ marginBottom: '4rem' }}>
                <h2 style={{ marginBottom: '2rem', color: '#fff' }}>Our Offerings</h2>
                <ul style={{ display: 'grid', gap: '1rem' }}>
                    {advantageData.offerings.map((offering, index) => (
                        <li key={index} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            fontSize: '1.1rem',
                            background: 'rgba(255,255,255,0.02)',
                            padding: '1rem',
                            borderRadius: '8px'
                        }}>
                            <ArrowRightCircle size={20} color="var(--secondary-color)" />
                            {offering}
                        </li>
                    ))}
                </ul>
            </div>

            <div style={{
                background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                padding: '3rem',
                borderRadius: '16px',
                textAlign: 'center',
                color: '#fff'
            }}>
                <h2 style={{ marginBottom: '1rem' }}>{advantageData.tagline}</h2>
                <p style={{ marginBottom: '0' }}>{advantageData.closing}</p>
            </div>
        </div>
    );
};

export default Advantage;
