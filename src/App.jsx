// src/App.jsx
import React from 'react';
import './styles/main.css';
import './styles/Landing.css';

import Header from './layouts/Header';
import HeroSection from './layouts/HeroSection';
import FeatureGrid from './layouts/FeatureGrid';
import PricingTable from './layouts/PricingTable';
import Footer from './layouts/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main id="main-content-area">
        <HeroSection />
        <FeatureGrid />
        <PricingTable />
      </main>
      <Footer />
    </>
  );
}
