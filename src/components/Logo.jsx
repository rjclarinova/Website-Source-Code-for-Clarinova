import React from 'react';

const Logo = ({ className }) => {
  return (
    <div className={`logo-container ${className || ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#2979FF" />
          </linearGradient>
        </defs>
        <path d="M50 10 C 20 10 10 30 10 50 C 10 70 20 90 50 90 L 80 90 L 80 70 L 50 70 C 35 70 30 60 30 50 C 30 40 35 30 50 30 Z" fill="url(#logoGradient)" />
        <circle cx="75" cy="25" r="12" fill="#00E5FF" />
      </svg>
      <span style={{ 
        fontFamily: "'Inter', sans-serif", 
        fontWeight: 'bold', 
        fontSize: '1.5rem', 
        color: '#fff', 
        letterSpacing: '-0.5px' 
      }}>
        Clarinova
      </span>
    </div>
  );
};

export default Logo;
