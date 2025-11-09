/**
 * JSON to TOON Converter
 * 
 * This module provides functions to convert between JSON and TOON formats.
 * TOON format is a custom format that represents JSON data in a more compact form.
 */

type JsonValue = string | number | boolean | null | JsonObject | JsonArray;
interface JsonObject { [key: string]: JsonValue; }
interface JsonArray extends Array<JsonValue> {}

export class JsonToToonConverter {
  /**
   * Convert a JSON object to TOON format
   * @param json The JSON object to convert
   * @returns A string in TOON format
   */
  public static toToon(json: JsonValue): string {
    return this.formatValue(json, 0);
  }

  private static formatValue(value: JsonValue, indent: number = 0): string {
    const indentStr = ' '.repeat(indent);
    
    if (value === null) return 'null';
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'string') return value;
    
    if (Array.isArray(value)) {
      if (value.length === 0) return '[]';
      
      // Check if array contains objects with consistent structure
      if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null && !Array.isArray(value[0])) {
        const firstObj = value[0] as JsonObject;
        const keys = Object.keys(firstObj);
        
        // Check if all objects have the same keys
        const allSameStructure = value.every(item => 
          typeof item === 'object' && item !== null && !Array.isArray(item) &&
          Object.keys(item as JsonObject).length === keys.length &&
          Object.keys(item as JsonObject).every(key => keys.includes(key))
        );
        
        if (allSameStructure) {
          const result = `[${value.length},]{${keys.join(',')}}:\n`;
          const rows = value.map(item => {
            const obj = item as JsonObject;
            return indentStr + '  ' + keys.map(key => this.formatSimpleValue(obj[key])).join(',');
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
    const obj = value as JsonObject;
    const entries = Object.entries(obj);
    
    if (entries.length === 0) return '{}';
    
    return entries.map(([key, val]) => {
      if (typeof val === 'object' && val !== null) {
        if (Array.isArray(val)) {
          return `${key}:\n${indentStr}  ${this.formatValue(val, indent + 2)}`;
        } else {
          const subEntries = Object.entries(val as JsonObject);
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

  private static formatSimpleValue(value: JsonValue): string {
    if (value === null) return 'null';
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'string') return value;
    return String(value);
  }

  /**
   * Convert a TOON formatted string back to a JSON object
   * @param toon The TOON string to convert
   * @returns The parsed JSON object
   */
  public static fromToon(toon: string): JsonValue {
    return this.parseToonFormat(toon.trim());
  }

  private static parseToonFormat(toon: string): JsonValue {
    const lines = toon.split('\n').map(line => line.trimRight());
    
    // Handle simple values
    if (lines.length === 1) {
      const line = lines[0].trim();
      if (line === 'null') return null;
      if (line === 'true') return true;
      if (line === 'false') return false;
      if (!isNaN(Number(line))) return Number(line);
      
      // Check for simple array format [n]: values
      const simpleArrayMatch = line.match(/^\[(\d+)\]:\s*(.+)$/);
      if (simpleArrayMatch) {
        const [, , values] = simpleArrayMatch;
        return values.split(',').map(v => {
          const val = v.trim();
          if (val === 'null') return null;
          if (val === 'true') return true;
          if (val === 'false') return false;
          if (!isNaN(Number(val))) return Number(val);
          return val;
        });
      }
      
      return line;
    }
    
    return this.parseComplexValue(lines, 0).value;
  }

  private static parseComplexValue(lines: string[], startIndex: number): { value: JsonValue; nextIndex: number } {
    let currentIndex = startIndex;
    const result: JsonObject = {};
    
    while (currentIndex < lines.length) {
      const line = lines[currentIndex];
      const trimmedLine = line.trim();
      
      if (!trimmedLine) {
        currentIndex++;
        continue;
      }
      
      // Check for array format [n,]{keys}: or [n]:
      const arrayMatch = trimmedLine.match(/^(\w+):\s*\[(\d+)(?:,)?\](?:\{([^}]+)\})?:\s*(.*)$/);
      if (arrayMatch) {
        const [, key, count, keys, values] = arrayMatch;
        const arrayCount = parseInt(count);
        
        if (keys) {
          // Structured array with objects
          const keyList = keys.split(',');
          const array: JsonObject[] = [];
          
          currentIndex++;
          for (let i = 0; i < arrayCount && currentIndex < lines.length; i++) {
            const dataLine = lines[currentIndex].trim();
            const values = dataLine.split(',');
            const obj: JsonObject = {};
            
            keyList.forEach((k, idx) => {
              if (idx < values.length) {
                const val = values[idx].trim();
                if (val === 'null') obj[k] = null;
                else if (val === 'true') obj[k] = true;
                else if (val === 'false') obj[k] = false;
                else if (!isNaN(Number(val))) obj[k] = Number(val);
                else obj[k] = val;
              }
            });
            
            array.push(obj);
            currentIndex++;
          }
          
          result[key] = array;
        } else if (values) {
          // Simple array
          const array = values.split(',').map(v => {
            const val = v.trim();
            if (val === 'null') return null;
            if (val === 'true') return true;
            if (val === 'false') return false;
            if (!isNaN(Number(val))) return Number(val);
            return val;
          });
          result[key] = array;
          currentIndex++;
        }
        continue;
      }
      
      // Check for simple array format [n]: values
      const simpleArrayMatch = trimmedLine.match(/^(\w+):\s*\[(\d+)\]:\s*(.+)$/);
      if (simpleArrayMatch) {
        const [, key, , values] = simpleArrayMatch;
        const array = values.split(',').map(v => {
          const val = v.trim();
          if (val === 'null') return null;
          if (val === 'true') return true;
          if (val === 'false') return false;
          if (!isNaN(Number(val))) return Number(val);
          return val;
        });
        result[key] = array;
        currentIndex++;
        continue;
      }
      
      // Check for nested array format key:\n  [n]: values
      if (trimmedLine.endsWith(':') && !trimmedLine.includes(' ')) {
        const key = trimmedLine.slice(0, -1);
        currentIndex++;
        
        if (currentIndex < lines.length) {
          const nextLine = lines[currentIndex].trim();
          const nestedArrayMatch = nextLine.match(/^\[(\d+)\]:\s*(.+)$/);
          
          if (nestedArrayMatch) {
            const [, , values] = nestedArrayMatch;
            const array = values.split(',').map(v => {
              const val = v.trim();
              if (val === 'null') return null;
              if (val === 'true') return true;
              if (val === 'false') return false;
              if (!isNaN(Number(val))) return Number(val);
              return val;
            });
            result[key] = array;
            currentIndex++;
            continue;
          }
        }
        
        // If not an array, continue with regular object parsing
        currentIndex--;
      }
      
      // Check for object property
      const propertyMatch = trimmedLine.match(/^(\w+):\s*(.*)$/);
      if (propertyMatch) {
        const [, key, value] = propertyMatch;
        
        if (value.trim()) {
          // Simple property with value on same line
          const val = value.trim();
          if (val === 'null') result[key] = null;
          else if (val === 'true') result[key] = true;
          else if (val === 'false') result[key] = false;
          else if (!isNaN(Number(val))) result[key] = Number(val);
          else result[key] = val;
          currentIndex++;
        } else {
          // Complex property - look for nested content
          currentIndex++;
          const nestedObj: JsonObject = {};
          
          while (currentIndex < lines.length) {
            const nestedLine = lines[currentIndex];
            if (nestedLine.trim() === '' || !nestedLine.startsWith('  ')) {
              break;
            }
            
            const nestedTrimmed = nestedLine.trim();
            const nestedMatch = nestedTrimmed.match(/^(\w+):\s*(.+)$/);
            
            if (nestedMatch) {
              const [, nestedKey, nestedValue] = nestedMatch;
              const val = nestedValue.trim();
              
              // Check if it's an array format [n]: values
              const arrayMatch = val.match(/^\[(\d+)\]:\s*(.+)$/);
              if (arrayMatch) {
                const [, , values] = arrayMatch;
                const array = values.split(',').map(v => {
                  const item = v.trim();
                  if (item === 'null') return null;
                  if (item === 'true') return true;
                  if (item === 'false') return false;
                  if (!isNaN(Number(item))) return Number(item);
                  return item;
                });
                nestedObj[nestedKey] = array;
              } else {
                // Regular value
                if (val === 'null') nestedObj[nestedKey] = null;
                else if (val === 'true') nestedObj[nestedKey] = true;
                else if (val === 'false') nestedObj[nestedKey] = false;
                else if (!isNaN(Number(val))) nestedObj[nestedKey] = Number(val);
                else nestedObj[nestedKey] = val;
              }
            }
            
            currentIndex++;
          }
          
          result[key] = nestedObj;
        }
        continue;
      }
      
      currentIndex++;
    }
    
    return { value: result, nextIndex: currentIndex };
  }

}

// Convenience functions
export function toToon(json: JsonValue): string {
  return JsonToToonConverter.toToon(json);
}

export function fromToon(toon: string): JsonValue {
  return JsonToToonConverter.fromToon(toon);
}

export default {
  toToon,
  fromToon,
  JsonToToonConverter
};
