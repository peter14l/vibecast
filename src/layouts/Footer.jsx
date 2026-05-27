// src/layouts/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer-sec">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="logo-text">Vibe<span className="accent-text">Cast</span></span>
          <p className="brand-disclaimer">
            Autopilot vibe-marketing built securely for builders.
          </p>
        </div>
        
        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="footer-column">
            <h4>Integrations</h4>
            <a href="#features">Git Hooks</a>
            <a href="#features">VS Code Extension</a>
            <a href="#features">OAuth Scope Policies</a>
          </div>
          <div className="footer-column">
            <h4>Safety & Policy</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <div className="safety-warning-box">
          <p>
            <strong>OAuth Security Notice:</strong> VibeCast uses granular API access tokens that only allow creation of draft or published content. We will never request permissions to delete your existing posts or read personal conversations. To protect your brand, we recommend using dedicated social handles for automation.
          </p>
        </div>
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} VibeCast. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
