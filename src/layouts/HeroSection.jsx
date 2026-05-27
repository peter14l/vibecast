// src/layouts/HeroSection.jsx
import React, { useState } from 'react';

const mockActivity = [
  {
    commit: 'git commit -m "feat(auth): migrate to passwordless magic links"',
    vibe: 'magic links are finally live! Authentication flow is super clean now.',
    posts: {
      twitter: 'Authentication just got a major upgrade. Magic links are officially live! 🎉 No more password fatigue, just smooth magic. Build details in bio.',
      linkedin: 'I just completed a major refactoring of our user authentication. By moving to passwordless magic links, we\'ve improved user onboarding friction while hardening our security layout. Feedback is welcome!',
      devto: 'Why I Ditched Passwords for Magic Links: Dev Log #12\n\nPasswords are a hassle. In this update, I walkthrough my journey of migrating the auth stack to passwordless magic links and how it affects security architecture.'
    }
  },
  {
    commit: 'git commit -m "perf: reduce query latency by 45% using indexes"',
    vibe: 'Queries are flying now. 45% latency drop. SQL index optimization was worth it.',
    posts: {
      twitter: 'Latency down by 45%! Optimized database query indexes today. Speed is a feature.',
      linkedin: 'Performance engineering update: By refactoring our database queries and implementing targeted indexing, we managed to reduce API latency by 45%. This drastically improves server response times and scales our infrastructure.',
      devto: 'Shaving 45% Off Latency: A Database Indexing Story\n\nRead about how we analyzed query execution plans, identified bottlenecks, and structured indexes to achieve a 45% drop in API latency.'
    }
  }
];

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const [activeSimIndex, setActiveSimIndex] = useState(0);
  const [activePlatform, setActivePlatform] = useState('twitter');

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const nextSimulation = () => {
    setActiveSimIndex((prev) => (prev + 1) % mockActivity.length);
  };

  return (
    <section className="hero-section" id="hero">
      <div className="container hero-container-grid">
        <div className="hero-info">
          <div className="status-pill">
            <span className="pill-dot"></span>
            <span className="pill-text">Building in Public, Automated</span>
          </div>
          
          <h1 className="hero-title">
            Your Code is Your Content.<br />
            <span className="highlight-text-gradient">Vibe-Market on Autopilot.</span>
          </h1>
          
          <p className="hero-description">
            VibeCast turns your git commits, local builds, and IDE thoughts into highly engaging developer-focused social posts. Keep coding while AI agents manage your growth.
          </p>

          <form onSubmit={handleWaitlistSubmit} className="waitlist-form" id="waitlist">
            {!submitted ? (
              <div className="input-group">
                <input 
                  type="email" 
                  placeholder="Enter your developer email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="waitlist-input"
                  required
                  aria-label="Developer Email for Waitlist"
                />
                <button type="submit" className="waitlist-btn transition-base">
                  Get Early Access
                </button>
              </div>
            ) : (
              <div className="success-message">
                Thanks for joining the waitlist! We will notify you when early access seats open.
              </div>
            )}
            {errorMsg && <p className="error-message" role="alert">{errorMsg}</p>}
          </form>

          <p className="waitlist-subtext">
            No spam. Dedicated to developer branding privacy.
          </p>
        </div>

        <div className="hero-visual">
          <div className="visual-card terminal-card">
            <div className="card-header">
              <span className="window-dot red"></span>
              <span className="window-dot yellow"></span>
              <span className="window-dot green"></span>
              <span className="card-title">vibecast-cli --listen</span>
            </div>
            <div className="card-body terminal-body animate-fade-in" key={activeSimIndex}>
              <p className="terminal-cmd">$ {mockActivity[activeSimIndex].commit}</p>
              <p className="terminal-log">Sending git payload to VibeCast Agent...</p>
              <p className="terminal-cmd">$ vibecast prompt</p>
              <p className="terminal-prompt">Vibe entry: &quot;{mockActivity[activeSimIndex].vibe}&quot;</p>
              <p className="terminal-success">Processing... Generated draft drafts successfully.</p>
              <button onClick={nextSimulation} className="sim-cycle-btn transition-base">
                Try Another Commit
              </button>
            </div>
          </div>

          <div className="visual-card preview-card">
            <div className="card-header">
              <span className="card-title">Generated Agent Drafts</span>
              <div className="platform-tabs">
                <button 
                  onClick={() => setActivePlatform('twitter')} 
                  className={`tab-btn ${activePlatform === 'twitter' ? 'active' : ''}`}
                >
                  X / Twitter
                </button>
                <button 
                  onClick={() => setActivePlatform('linkedin')} 
                  className={`tab-btn ${activePlatform === 'linkedin' ? 'active' : ''}`}
                >
                  LinkedIn
                </button>
                <button 
                  onClick={() => setActivePlatform('devto')} 
                  className={`tab-btn ${activePlatform === 'devto' ? 'active' : ''}`}
                >
                  dev.to
                </button>
              </div>
            </div>
            <div className="card-body preview-body">
              <div className="post-preview-container animate-fade-in" key={`${activePlatform}-${activeSimIndex}`}>
                <div className="post-header">
                  <div className="avatar-placeholder"></div>
                  <div>
                    <p className="profile-name">Developer Brand</p>
                    <p className="profile-handle">@dev_handle</p>
                  </div>
                </div>
                <div className="post-content">
                  {mockActivity[activeSimIndex].posts[activePlatform]}
                </div>
                <div className="post-actions-mock">
                  <div className="action-pill">Autopilot Queue: Ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
