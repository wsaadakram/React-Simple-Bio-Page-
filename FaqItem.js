import React, { useState } from 'react';
import './FaqItem.css';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAnswer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="faq-item">
      <div className="faq-question">
        <h3 className="question-text">{question}</h3>
        <button 
          className="toggle-button"
          onClick={toggleAnswer}
          aria-label={isOpen ? 'Hide answer' : 'Show answer'}
        >
          {isOpen ? '−' : '+'}
        </button>
      </div>
      {isOpen && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FaqItem; 