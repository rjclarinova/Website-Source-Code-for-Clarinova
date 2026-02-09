import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import './Layout.css';
import companyData from '../data/company.json';

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    // Link helper to mark active state
    const NavLink = ({ to, children }) => {
        const isActive = location.pathname === to;
        return (
            <Link
                to={to}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
            >
                {children}
            </Link>
        );
    };

    return (
        <div className="app-layout">
            <header className="header">
                <div className="container header-container">
                    <Link to="/" onClick={closeMenu}>
                        <Logo />
                    </Link>

                    <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                        {isMenuOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
                    </button>

                    <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/about">About Us</NavLink>
                        <NavLink to="/vision">Vision</NavLink>
                        <NavLink to="/approach">Approach</NavLink>
                        <NavLink to="/value-proposition">Value Proposition</NavLink>
                        <NavLink to="/advantage">Advantage</NavLink>
                        <NavLink to="/careers">Careers</NavLink>
                        <NavLink to="/contact">Contact</NavLink>

                    </nav>
                </div>
            </header>

            <main className="main-content">
                {children}
            </main>

            <footer className="footer">
                <div className="container footer-content">
                    <div className="footer-section">
                        <Logo />
                        <p className="footer-tagline">
                            Empowering Investment Operations Through Technology
                        </p>
                    </div>

                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul className="footer-links">
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/vision">Vision</Link></li>
                            <li><Link to="/approach">Approach</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                            <li><Link to="/contact">Contact</Link></li>

                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Contact Us</h3>
                        <div className="contact-item">
                            <Phone size={16} className="icon" />
                            <span>{companyData.phone}</span>
                        </div>
                        <div className="contact-item">
                            <Mail size={16} className="icon" />
                            <span>{companyData.email}</span>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {companyData.name}. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
