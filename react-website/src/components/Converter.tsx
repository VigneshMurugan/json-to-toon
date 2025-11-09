import React, { useState, useEffect } from 'react';
import { toToon } from 'json-to-toon';

const Converter: React.FC = () => {
  const [jsonInput, setJsonInput] = useState(`{
  "metadata": {
    "version": 1,
    "author": "test"
  },
  "items": [
    {
      "id": 1,
      "name": "Item1"
    },
    {
      "id": 2,
      "name": "Item2"
    }
  ],
  "tags": ["alpha", "beta", "gamma"]
}`);
  const [toonOutput, setToonOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const showError = (message: string) => {
    setError(message);
    setTimeout(() => setError(''), 5000);
  };

  const showSuccess = (message: string) => {
    setSuccess(message);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleJsonToToon = () => {
    try {
      setIsLoading(true);
      setError('');
      
      const jsonText = jsonInput.trim();
      if (!jsonText) {
        throw new Error('Please enter some JSON data');
      }
      
      const jsonData = JSON.parse(jsonText);
      const toonResult = toToon(jsonData);
      
      setToonOutput(toonResult);
      showSuccess('Successfully converted JSON to TOON!');
      
    } catch (error) {
      if (error instanceof SyntaxError) {
        showError('Invalid JSON format. Please check your JSON syntax.');
      } else {
        showError((error as Error).message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormatJson = () => {
    try {
      const jsonText = jsonInput.trim();
      if (!jsonText) {
        throw new Error('Please enter some JSON data to format');
      }
      
      const jsonData = JSON.parse(jsonText);
      const formattedJson = JSON.stringify(jsonData, null, 2);
      
      setJsonInput(formattedJson);
      showSuccess('JSON formatted successfully!');
      
    } catch (error) {
      showError('Invalid JSON format. Cannot format.');
    }
  };

  const handleCopyToon = async () => {
    try {
      const toonText = toonOutput.trim();
      if (!toonText) {
        throw new Error('No TOON data to copy');
      }
      
      await navigator.clipboard.writeText(toonText);
      showSuccess('TOON data copied to clipboard!');
      
    } catch (error) {
      showError('Failed to copy to clipboard');
    }
  };

  const handleClearAll = () => {
    setJsonInput('');
    setToonOutput('');
    showSuccess('All fields cleared!');
  };

  // Auto-convert on component mount
  useEffect(() => {
    handleJsonToToon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <main className="converter">
        <div className="panel json-panel">
          <div className="panel-header">
            <h2>JSON Input</h2>
            <button 
              className="btn btn-secondary" 
              onClick={handleFormatJson}
            >
              Format JSON
            </button>
          </div>
          <textarea 
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Enter your JSON here..."
            spellCheck={false}
          />
        </div>

        <div className="controls">
          <button 
            className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
            onClick={handleJsonToToon}
            disabled={isLoading}
          >
            Convert to TOON
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleClearAll}
          >
            Clear All
          </button>
        </div>

        <div className="panel toon-panel">
          <div className="panel-header">
            <h2>TOON Output</h2>
            <button 
              className="btn btn-secondary" 
              onClick={handleCopyToon}
            >
              Copy TOON
            </button>
          </div>
          <textarea 
            value={toonOutput}
            placeholder="TOON format will appear here..."
            spellCheck={false}
            readOnly
          />
        </div>
      </main>

      {/* Success/Error Messages */}
      {success && (
        <div className="success-message show">
          {success}
        </div>
      )}
      {error && (
        <div className="error-message show">
          {error}
        </div>
      )}
    </>
  );
};

export default Converter;
