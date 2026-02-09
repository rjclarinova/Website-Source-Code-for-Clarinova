import React, { useState } from 'react';
import careersData from '../data/careers.json';
import './Careers.css';
import { Briefcase, MapPin, Clock, ChevronRight, ExternalLink, ShieldCheck, Zap, Cpu } from 'lucide-react';

const Careers = () => {
    const { manualPostings, externalSources } = careersData;
    const [expandedJob, setExpandedJob] = useState(null);

    const toggleJob = (id, e) => {
        e.stopPropagation();
        setExpandedJob(expandedJob === id ? null : id);
    };

    const handlePortalClick = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="careers-page-v2">
            <div className="futuristic-bg">
                <div className="grid-overlay"></div>
                <div className="data-pulse pulse-1"></div>
                <div className="data-pulse pulse-2"></div>
            </div>

            <section className="careers-hero-v2">
                <div className="container hero-inner">
                    <div className="tech-badge">
                        <Cpu size={14} />
                        <span>Redefining Fintech Excellence</span>
                    </div>
                    <h1>Engineer Your <span>Future</span></h1>
                    <p>Join a team of elite architects and developers redefining investment operations at scale.</p>
                </div>
            </section>

            <section className="careers-content container">
                <div className="portals-section-v2">
                    <div className="section-head-tech">
                        <div className="tech-icon-box">
                            <ShieldCheck size={32} />
                        </div>
                        <h2>Global Talent Portals</h2>
                        <p>We leverage industry-leading platforms to connect with the best minds in fintech.</p>
                    </div>

                    <div className="tech-grid">
                        {externalSources && externalSources.map((source, index) => (
                            source.enabled && (
                                <div
                                    key={index}
                                    className="tech-card"
                                    onClick={() => handlePortalClick(source.url)}
                                >
                                    <div className="card-glow"></div>
                                    <div className="tech-card-inner">
                                        <div className="platform-icon">
                                            {source.platform === 'LinkedIn' ? <Zap size={32} /> : <Briefcase size={32} />}
                                        </div>
                                        <h3>{source.platform}</h3>
                                        <p>{source.message}</p>
                                        <div className="tech-link">
                                            <span>Open Portal</span>
                                            <ExternalLink size={16} />
                                        </div>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                </div>

                {manualPostings && manualPostings.length > 0 && (
                    <div className="manual-openings-tech">
                        <div className="section-head-tech">
                            <h2>Specialized Roles</h2>
                        </div>
                        <div className="tech-job-list">
                            {manualPostings.map((job) => (
                                <div
                                    key={job.id}
                                    className={`tech-job-card ${expandedJob === job.id ? 'is-expanded' : ''}`}
                                    onClick={(e) => toggleJob(job.id, e)}
                                >
                                    <div className="card-top">
                                        <div className="job-core">
                                            <div className="job-hex-icon">
                                                <Briefcase size={20} />
                                            </div>
                                            <div className="job-title-grp">
                                                <h3>{job.title}</h3>
                                                <div className="job-meta-v2">
                                                    <span><MapPin size={14} /> {job.location}</span>
                                                    <span><Clock size={14} /> {job.type}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <ChevronRight className="tech-arrow" size={24} />
                                    </div>

                                    <div className="card-expanded-content">
                                        <div className="expanded-inner">
                                            <div className="tech-block">
                                                <h4>Role Overview</h4>
                                                <p>{job.description}</p>
                                            </div>
                                            <div className="tech-block">
                                                <h4>Candidate Requirements</h4>
                                                <ul>
                                                    {job.requirements.map((req, index) => (
                                                        <li key={index}>{req}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <button className="tech-apply-btn" onClick={(e) => {
                                                e.stopPropagation();
                                                window.location.href = `mailto:careers@clarinova.com?subject=Application for ${job.title}`;
                                            }}>
                                                Apply Directly
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Careers;
