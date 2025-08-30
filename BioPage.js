import React from 'react';
import profileImage from './profile.jpg';
import './BioPage.css';

function BioPage() {
  return (
    <div className="bio-page">
      <div className="bio-content">
        <img 
          src={profileImage} 
          alt="Profile" 
          className="profile-image"
        />
        
        <h1 className="name">Saad Akram</h1>
        
        <p className="biography">
          I am a passionate React developer and MERN stack developer with expertise in building modern web applications. 
          I specialize in creating scalable, user-friendly applications using MongoDB, Express.js, React.js, and Node.js.
        </p>
        
        <div className="skills-section">
          <h2>Skills</h2>
          <ul className="skills-list">
            <li>React.js Development</li>
            <li>MERN Stack (MongoDB, Express, React, Node.js)</li>
            <li>JavaScript & TypeScript</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BioPage; 