import React from 'react';
import ServiceCard from './ServiceCard';
import './ServiceList.css';

function ServiceList() {
  return (
    <div className="service-list">
      <h2 className="services-heading">Our Services</h2>
      <div className="services-container">
        <ServiceCard 
          title="Web Design" 
          description="We build modern websites with beautiful UI/UX design"
        />
        <ServiceCard 
          title="React Development" 
          description="Custom React applications with modern JavaScript features"
        />
        <ServiceCard 
          title="MERN Stack" 
          description="Full-stack applications using MongoDB, Express, React, and Node.js"
        />
        <ServiceCard 
          title="API Development" 
          description="RESTful APIs and backend services for your applications"
        />
      </div>
    </div>
  );
}

export default ServiceList; 