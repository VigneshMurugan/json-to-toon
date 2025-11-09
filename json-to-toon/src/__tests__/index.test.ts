import { toToon, fromToon, JsonToToonConverter } from '..';
import { describe, it, expect } from '@jest/globals';

type JsonValue = string | number | boolean | null | JsonObject | JsonArray;
interface JsonObject { [key: string]: JsonValue; }
interface JsonArray extends Array<JsonValue> {}

describe('JsonToToonConverter', () => {
  describe('toToon', () => {
    it('converts null to TOON format', () => {
      expect(toToon(null)).toBe('null');
    });

    it('converts booleans to TOON format', () => {
      expect(toToon(true)).toBe('true');
      expect(toToon(false)).toBe('false');
    });

    it('converts numbers to TOON format', () => {
      expect(toToon(42)).toBe('42');
      expect(toToon(3.14)).toBe('3.14');
      expect(toToon(-10)).toBe('-10');
    });

    it('converts strings to TOON format', () => {
      expect(toToon('hello')).toBe('hello');
      expect(toToon('test string')).toBe('test string');
    });

    it('converts arrays to TOON format', () => {
      expect(toToon([1, 2, 3])).toBe('[3]: 1,2,3');
      expect(toToon(['a', 'b', 'c'])).toBe('[3]: a,b,c');
      expect(toToon([true, false, null])).toBe('[3]: true,false,null');
    });

    it('converts objects to TOON format', () => {
      // Note: The order of properties might vary, so we'll check with fromToon instead
      const obj1 = { a: 1, b: 'test' } as JsonObject;
      const toon1 = toToon(obj1);
      expect(fromToon(toon1)).toEqual(obj1);
      
      const obj2 = { nested: { a: 1 } } as JsonObject;
      const toon2 = toToon(obj2);


      expect(fromToon(toon2)).toEqual(obj2);
    });
  });

  describe('fromToon', () => {
    it('converts TOON format to JSON', () => {
      // Test basic types
      expect(fromToon('null')).toBeNull();
      expect(fromToon('true')).toBe(true);
      expect(fromToon('false')).toBe(false);
      expect(fromToon('42')).toBe(42);
      expect(fromToon('hello')).toBe('hello');
      
      // Test simple array
      expect(fromToon('[3]: 1,2,3')).toEqual([1, 2, 3]);
      
      // Test object with nested properties
      const complexToon = `metadata:
  version: 1
  author: test
tags:
  [3]: alpha,beta,gamma`;
      
      const result = fromToon(complexToon) as JsonObject;
      expect(result).toHaveProperty('metadata');
      expect(result).toHaveProperty('tags');
      expect((result.metadata as JsonObject).version).toBe(1);
      expect((result.metadata as JsonObject).author).toBe('test');
      expect(result.tags).toEqual(['alpha', 'beta', 'gamma']);
    });
  });

  describe('round-trip conversion', () => {
    it('converts JSON to TOON and back to the same JSON', () => {
      const testCases: JsonValue[] = [
        null,
        true,
        false,
        42,
        3.14,
        'test string',
        [1, 2, 3],
        { a: 1, b: 'test' },
        { nested: { array: [1, 2, 3] } },
        { bool: true, num: 42, str: 'test', arr: [1, 'a', true], nested: { x: 'y' } } as JsonObject
      ];

      testCases.forEach(testCase => {
        const toon = toToon(testCase);
        const json = fromToon(toon);
        expect(json).toEqual(testCase);
      });
    });
  });
});
