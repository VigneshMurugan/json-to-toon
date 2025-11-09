import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Converter from './components/Converter';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import AdBanner from './components/AdBanner';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        <Header />
        
        {/* Top Banner Ad */}
        <AdBanner id="ad-banner-top" className="ad-banner-top" />
        
        <Converter />
        
        {/* Middle Banner Ad */}
        <AdBanner id="ad-banner-middle" className="ad-banner-middle" />
        
        <InfoSection />
        
        <ErrorMessage />
        
        {/* Bottom Banner Ad */}
        <AdBanner id="ad-banner-bottom" className="ad-banner-bottom" />
      </div>
      
      <Footer />
      
      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
