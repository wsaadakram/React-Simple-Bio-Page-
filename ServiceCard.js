import React from 'react';
import './ServiceCard.css';

function ServiceCard({ title, description }) {
  return (
    <div className="service-card">
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </div>
  );
}

export default ServiceCard; 