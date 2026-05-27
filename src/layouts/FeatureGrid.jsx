// src/layouts/FeatureGrid.jsx
import React from 'react';

const features = [
  {
    id: 'feat-git-hooks',
    title: 'Git-Hook Triggers',
    description: 'Install a pre-commit or post-commit hook in seconds. Automatically tracks file edits, commits, and compilation status to assemble marketing updates.',
    icon: (
      <svg className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: 'feat-ide-ext',
    title: 'VS Code Extension',
    description: 'Log your mood or dev context with simple keyboard shortcuts directly inside your editor. No need to context switch out of your codebase.',
    icon: (
      <svg className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 'feat-autopilot',
    title: 'Smart Autopilot',
    description: 'Set rules for different platforms. Minor patches post directly, while major releases and large architecture refactors await your review.',
    icon: (
      <svg className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    )
  },
  {
    id: 'feat-privacy',
    title: 'Privacy Scoped OAuth',
    description: 'We request only the absolute minimal posting scopes. We never ask for message readings, list views, or delete accesses to secure your personal reputation.',
    icon: (
      <svg className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
];

export default function FeatureGrid() {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Built specifically for developer velocity</h2>
          <p className="section-subtitle">
            Skip the marketing hassle. Focus on shipping code while our system handles public growth.
          </p>
        </div>
        
        <div className="features-grid-layout">
          {features.map((feature) => (
            <div className="feature-card" key={feature.id} id={feature.id}>
              <div className="icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
