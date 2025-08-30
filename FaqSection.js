import React from 'react';
import FaqItem from './FaqItem';
import './FaqSection.css';

function FaqSection() {
  const faqData = [
    {
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces, particularly single-page applications. It's used for handling the view layer and can be used for developing both web and mobile applications."
    },
    {
      question: "What is the useState hook?",
      answer: "useState is a React Hook that allows you to add state to functional components. It returns an array with the current state value and a function to update it, enabling you to manage component state."
    },
    {
      question: "How do I create a React component?",
      answer: "You can create a React component by defining a JavaScript function that returns JSX. Components can be functional (using hooks) or class-based. They should start with a capital letter and can accept props as parameters."
    },
    {
      question: "What is JSX?",
      answer: "JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files. It makes React components more readable and easier to write, as it looks similar to HTML but has the full power of JavaScript."
    },
    {
      question: "How does React handle state updates?",
      answer: "React uses a virtual DOM to efficiently update the actual DOM. When state changes, React creates a new virtual DOM tree, compares it with the previous one, and only updates the parts that have changed, making it very performant."
    }
  ];

  return (
    <div className="faq-section">
      <h2 className="faq-heading">Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqData.map((faq, index) => (
          <FaqItem 
            key={index}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
      </div>
    </div>
  );
}

export default FaqSection; 