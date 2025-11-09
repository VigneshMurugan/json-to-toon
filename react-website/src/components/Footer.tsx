import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer>
      <p>
        Built with{' '}
        <a 
          href="https://www.npmjs.com/package/json-to-toon" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          json-to-toon
        </a>{' '}
        library
      </p>
    </footer>
  );
};

export default Footer;
