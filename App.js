import React from 'react';
import BioPage from './BioPage';
import ServiceList from './ServiceList';
import FaqSection from './FaqSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <BioPage />
      <ServiceList />
      <FaqSection />
    </div>
  );
}

export default App; 