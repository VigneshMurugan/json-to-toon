import React from 'react';
import AdBanner from './AdBanner';

const InfoSection: React.FC = () => {
  return (
    <div className="info-section">
      <div className="info-card">
        <h3>About TOON Format</h3>
        <p>TOON is a structured, human-readable representation of JSON data that presents information in a tabular and hierarchical format.</p>
        <ul>
          <li><strong>Simple arrays:</strong> <code>[count]: value1,value2,value3</code></li>
          <li><strong>Object arrays:</strong> <code>[count,]&#123;key1,key2&#125;: row1,row2</code></li>
          <li><strong>Nested objects:</strong> Hierarchical structure with proper indentation</li>
        </ul>
      </div>
      
      <div className="info-card">
        <h3>Example</h3>
        <pre><code>{`metadata:
  version: 1
  author: test
items:
  [2,]{id,name}:
    1,Item1
    2,Item2
tags:
  [3]: alpha,beta,gamma`}</code></pre>
      </div>
      
      {/* Sidebar Ad */}
      <AdBanner id="ad-sidebar" className="ad-sidebar" />
    </div>
  );
};

export default InfoSection;
