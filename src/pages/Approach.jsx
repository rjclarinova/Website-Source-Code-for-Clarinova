import React from 'react';
import { Helmet } from 'react-helmet-async';
import approachData from '../data/approach.json';
import companyData from '../data/company.json';
import { Brain, Code, Globe, Rocket } from 'lucide-react';
import '../styles/Pages.css';

const icons = {
    "Domain-Driven Consulting": Brain,
    "Technical Excellence": Code,
    "Glocal Delivery Model": Globe,
    "Future-Ready Solutions": Rocket
};

const Approach = () => {
    return (
        <div className="page-container animate-fade-in" style={{ maxWidth: '1100px' }}>
            <Helmet>
                <title>{approachData.title} | {companyData.name}</title>
            </Helmet>

            <header className="page-header animate-slide-up">
                <h1 className="page-title">{approachData.title}</h1>
            </header>

            <div className="alternating-container">
                {approachData.items.map((item, index) => {
                    const Icon = icons[item.title] || Brain;
                    const isEven = index % 2 === 1;
                    return (
                        <div
                            key={index}
                            className={`alternating-row ${isEven ? 'reverse' : ''} animate-slide-up`}
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div className="alternating-image-box">
                                <Icon size={80} color="var(--primary-color)" style={{ position: 'relative', zIndex: 1 }} />
                            </div>
                            <div className="alternating-content-box">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Approach;

