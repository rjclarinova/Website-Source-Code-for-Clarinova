import React from 'react';
import { Helmet } from 'react-helmet-async';
import valueData from '../data/valueProposition.json';
import companyData from '../data/company.json';
import { Award, Layers, Users, Zap } from 'lucide-react';
import '../styles/Pages.css';

const icons = {
    "Investment Domain Expertise": Award,
    "Technology Leadership": Layers,
    "Client-Centric Delivery": Users,
    "End-to-End Services": Zap
};

const ValueProposition = () => {
    return (
        <div className="page-container animate-fade-in">
            <Helmet>
                <title>{valueData.title} | {companyData.name}</title>
            </Helmet>

            <header className="page-header animate-slide-up">
                <h1 className="page-title">{valueData.title}</h1>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {valueData.items.map((item, index) => {
                    const Icon = icons[item.title] || Award;
                    return (
                        <div key={index} className={`content-card animate-scale-in delay-${(index % 3) + 1}`}>
                            <Icon size={40} color="var(--primary-color)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ marginBottom: '1rem', color: '#fff', fontSize: '1.25rem' }}>{item.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{item.description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ValueProposition;

