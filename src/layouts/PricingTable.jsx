// src/layouts/PricingTable.jsx
import React, { useState } from 'react';

const pricingTiers = {
  global: [
    {
      name: 'Hobby',
      price: '$0',
      period: 'forever',
      desc: 'Perfect for side projects and weekend builders.',
      features: ['1 Project limit', 'Twitter/X integration only', '5 Auto-drafts per month', 'Manual approval required']
    },
    {
      name: 'Indie Pro',
      price: '$19',
      period: 'month',
      desc: 'For active builders looking to grow their brand consistency.',
      features: ['Unlimited Projects', 'Twitter/X & LinkedIn integrations', 'Smart Autopilot (minor posts direct)', 'VS Code extension access', 'Analytics dashboard'],
      popular: true
    },
    {
      name: 'SaaS Growth',
      price: '$49',
      period: 'month',
      desc: 'For small startup teams and high-frequency content distribution.',
      features: ['Everything in Pro', 'dev.to & Medium publication drafts', 'Multiple platform accounts', 'Custom AI agent tone parameters', 'Weekly summarized newsletter drafts']
    }
  ],
  ppp_in: [
    {
      name: 'Hobby',
      price: '₹0',
      period: 'forever',
      desc: 'Perfect for side projects and weekend builders.',
      features: ['1 Project limit', 'Twitter/X integration only', '5 Auto-drafts per month', 'Manual approval required']
    },
    {
      name: 'Indie Pro',
      price: '₹499',
      period: 'month',
      desc: 'For active builders looking to grow their brand consistency.',
      features: ['Unlimited Projects', 'Twitter/X & LinkedIn integrations', 'Smart Autopilot (minor posts direct)', 'VS Code extension access', 'Analytics dashboard'],
      popular: true
    },
    {
      name: 'SaaS Growth',
      price: '₹1,499',
      period: 'month',
      desc: 'For small startup teams and high-frequency content distribution.',
      features: ['Everything in Pro', 'dev.to & Medium publication drafts', 'Multiple platform accounts', 'Custom AI agent tone parameters', 'Weekly summarized newsletter drafts']
    }
  ]
};

export default function PricingTable() {
  const [currencyMode, setCurrencyMode] = useState('ppp_in'); // Defaulting to localized INR

  const activeTiers = pricingTiers[currencyMode];

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Transparent, Globally Adjusted Pricing</h2>
          <p className="section-subtitle">
            Fair pricing matching local economies. Toggle between international and PPP-adjusted Indian pricing.
          </p>
          
          <div className="pricing-toggle-wrap">
            <button 
              onClick={() => setCurrencyMode('ppp_in')} 
              className={`toggle-btn ${currencyMode === 'ppp_in' ? 'active' : ''}`}
            >
              India (PPP Adjusted INR)
            </button>
            <button 
              onClick={() => setCurrencyMode('global')} 
              className={`toggle-btn ${currencyMode === 'global' ? 'active' : ''}`}
            >
              Global (USD)
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {activeTiers.map((tier) => (
            <div 
              className={`pricing-card ${tier.popular ? 'popular' : ''}`} 
              key={tier.name}
              id={`price-card-${tier.name.toLowerCase().replace(' ', '-')}`}
            >
              {tier.popular && <span className="badge-popular">Most Popular</span>}
              <h3 className="tier-name">{tier.name}</h3>
              <p className="tier-desc">{tier.desc}</p>
              
              <div className="price-wrap">
                <span className="price-amount">{tier.price}</span>
                <span className="price-period">/{tier.period}</span>
              </div>
              
              <ul className="tier-features" aria-label={`Features for ${tier.name} tier`}>
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <svg className="check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#waitlist" className={`action-btn ${tier.popular ? 'primary' : 'secondary'} transition-base`}>
                Get Early Access
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
