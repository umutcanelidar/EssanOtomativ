import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Campaigns from './components/Campaigns';
import Showcase from './components/Showcase';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Features />
      <Campaigns />
      <Showcase />
      <Footer />
    </div>
  );
}

export default App;
