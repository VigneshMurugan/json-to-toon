// JSON to TOON Converter - Browser Version
// Based on the json-to-toon npm package

class JsonToToonConverter {
  /**
   * Convert a JSON object to TOON format
   * @param {*} json The JSON object to convert
   * @returns {string} A string in TOON format
   */
  static toToon(json) {
    return this.formatValue(json, 0);
  }

  static formatValue(value, indent = 0) {
    const indentStr = ' '.repeat(indent);
    
    if (value === null) return 'null';
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'string') return value;
    
    if (Array.isArray(value)) {
      if (value.length === 0) return '[]';
      
      // Check if array contains objects with consistent structure
      if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null && !Array.isArray(value[0])) {
        const firstObj = value[0];
        const keys = Object.keys(firstObj);
        
        // Check if all objects have the same keys
        const allSameStructure = value.every(item => 
          typeof item === 'object' && item !== null && !Array.isArray(item) &&
          Object.keys(item).length === keys.length &&
          Object.keys(item).every(key => keys.includes(key))
        );
        
        if (allSameStructure) {
          const result = `[${value.length},]{${keys.join(',')}}:\n`;
          const rows = value.map(item => {
            return indentStr + '  ' + keys.map(key => this.formatSimpleValue(item[key])).join(',');
          }).join('\n');
          return result + rows;
        }
      }
      
      // For simple arrays or mixed arrays
      if (value.every(item => typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean' || item === null)) {
        return `[${value.length}]: ${value.map(item => this.formatSimpleValue(item)).join(',')}`;
      }
      
      // For complex nested arrays
      return `[\n${value.map(item => indentStr + '  ' + this.formatValue(item, indent + 2)).join('\n')}\n${indentStr}]`;
    }
    
    // Handle object
    const entries = Object.entries(value);
    
    if (entries.length === 0) return '{}';
    
    return entries.map(([key, val]) => {
      if (typeof val === 'object' && val !== null) {
        if (Array.isArray(val)) {
          return `${key}:\n${indentStr}  ${this.formatValue(val, indent + 2)}`;
        } else {
          const subEntries = Object.entries(val);
          if (subEntries.length <= 2) {
            // Simple nested object - format inline with proper array handling
            return `${key}:\n${subEntries.map(([k, v]) => {
              if (Array.isArray(v)) {
                if (v.every(item => typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean' || item === null)) {
                  return `${indentStr}  ${k}: [${v.length}]: ${v.map(item => this.formatSimpleValue(item)).join(',')}`;
                }
              }
              return `${indentStr}  ${k}: ${this.formatSimpleValue(v)}`;
            }).join('\n')}`;
          } else {
            // Complex nested object
            return `${key}:\n${indentStr}  ${this.formatValue(val, indent + 2)}`;
          }
        }
      } else {
        return `${key}: ${this.formatSimpleValue(val)}`;
      }
    }).join('\n');
  }

  static formatSimpleValue(value) {
    if (value === null) return 'null';
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'string') return value;
    return String(value);
  }

}

// Convenience functions
function toToon(json) {
  return JsonToToonConverter.toToon(json);
}

// DOM Elements
const jsonInput = document.getElementById('jsonInput');
const toonOutput = document.getElementById('toonOutput');
const jsonToToonBtn = document.getElementById('jsonToToonBtn');
const formatJsonBtn = document.getElementById('formatJsonBtn');
const copyToonBtn = document.getElementById('copyToonBtn');
const clearBtn = document.getElementById('clearBtn');
const errorMessage = document.getElementById('errorMessage');

// Utility functions
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('show');
  setTimeout(() => {
    errorMessage.classList.remove('show');
  }, 5000);
}

function showSuccess(message) {
  // Create success message element if it doesn't exist
  let successMessage = document.querySelector('.success-message');
  if (!successMessage) {
    successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    errorMessage.parentNode.insertBefore(successMessage, errorMessage);
  }
  
  successMessage.textContent = message;
  successMessage.classList.add('show');
  setTimeout(() => {
    successMessage.classList.remove('show');
  }, 3000);
}

function setButtonLoading(button, loading) {
  if (loading) {
    button.classList.add('loading');
    button.disabled = true;
  } else {
    button.classList.remove('loading');
    button.disabled = false;
  }
}

// Event handlers
jsonToToonBtn.addEventListener('click', () => {
  try {
    setButtonLoading(jsonToToonBtn, true);
    
    const jsonText = jsonInput.value.trim();
    if (!jsonText) {
      throw new Error('Please enter some JSON data');
    }
    
    const jsonData = JSON.parse(jsonText);
    const toonResult = toToon(jsonData);
    
    toonOutput.value = toonResult;
    showSuccess('Successfully converted JSON to TOON!');
    
  } catch (error) {
    if (error instanceof SyntaxError) {
      showError('Invalid JSON format. Please check your JSON syntax.');
    } else {
      showError(error.message);
    }
  } finally {
    setButtonLoading(jsonToToonBtn, false);
  }
});

formatJsonBtn.addEventListener('click', () => {
  try {
    const jsonText = jsonInput.value.trim();
    if (!jsonText) {
      throw new Error('Please enter some JSON data to format');
    }
    
    const jsonData = JSON.parse(jsonText);
    const formattedJson = JSON.stringify(jsonData, null, 2);
    
    jsonInput.value = formattedJson;
    showSuccess('JSON formatted successfully!');
    
  } catch (error) {
    showError('Invalid JSON format. Cannot format.');
  }
});

copyToonBtn.addEventListener('click', async () => {
  try {
    const toonText = toonOutput.value.trim();
    if (!toonText) {
      throw new Error('No TOON data to copy');
    }
    
    await navigator.clipboard.writeText(toonText);
    showSuccess('TOON data copied to clipboard!');
    
  } catch (error) {
    // Fallback for older browsers
    toonOutput.select();
    document.execCommand('copy');
    showSuccess('TOON data copied to clipboard!');
  }
});

clearBtn.addEventListener('click', () => {
  jsonInput.value = '';
  toonOutput.value = '';
  showSuccess('All fields cleared!');
});

// Initialize Google AdSense ads
function initializeAds() {
  try {
    // Only initialize if adsbygoogle is available
    if (typeof adsbygoogle !== 'undefined') {
      // Push all ad units
      const adElements = document.querySelectorAll('.adsbygoogle');
      adElements.forEach(() => {
        (adsbygoogle = window.adsbygoogle || []).push({});
      });
    }
  } catch (error) {
    console.log('AdSense not loaded or configured');
  }
}

// Auto-convert on load with the default JSON
document.addEventListener('DOMContentLoaded', () => {
  // Trigger conversion for the default JSON
  jsonToToonBtn.click();
  
  // Initialize ads after a short delay
  setTimeout(initializeAds, 1000);
});
