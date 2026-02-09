import React from 'react';
import { Helmet } from 'react-helmet-async';
import companyData from '../data/company.json';
import { Phone, Mail, MapPin } from 'lucide-react';
import '../styles/Pages.css';


const Contact = () => {
    return (
        <div className="page-container animate-fade-in">
            <Helmet>
                <title>Contact Us | {companyData.name}</title>
            </Helmet>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
                <div className="animate-slide-up">
                    <h1 className="page-title" style={{ textAlign: 'left' }}>Get in Touch</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        We are here to help you modernize your investment operations. Reach out to us through any of these channels.
                    </p>
                </div>

                <div className="content-card animate-scale-in delay-1">
                    <h2 style={{ marginBottom: '2.5rem', fontSize: '1.5rem', color: '#fff' }}>Contact Information</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Phone size={24} color="var(--primary-color)" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Phone</h3>
                                <a href={`tel:${companyData.phone}`} style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                                    {companyData.phone}
                                </a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Mail size={24} color="var(--primary-color)" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</h3>
                                <a href={`mailto:${companyData.email}`} style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                                    {companyData.email}
                                </a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <MapPin size={24} color="var(--primary-color)" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</h3>
                                <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>
                                    {companyData.address}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Contact;
