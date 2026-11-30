import { describe, expect, test } from 'vitest'
import { StringCompare } from '../lib/utils/stringCompare'


describe('String Compare', () => {
    test('Basic Comparisons', () => {
      expect(
        StringCompare("a", "b")
      ).toBe(-1)
      
      expect(
        StringCompare("b", "a")
      ).toBe(1)
      
      expect(
        StringCompare("a", "a")
      ).toBe(0)
    })
    
    test('Long words', () => {
      expect(
        StringCompare("aaaaaaaaaa", "aaaaaaaaab")
      ).toBe(-1)
      
      expect(
        StringCompare("aaaaaaaaab", "aaaaaaaaaa")
      ).toBe(1)
      
      expect(
        StringCompare("aaaaaaaaaa", "aaaaaaaaaa")
      ).toBe(0)
    })
    
    test('Special Characters', () => {
      expect(
        StringCompare("{-+09", "{-+09}")
      ).toBe(-1)
    })
})