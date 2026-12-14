import { describe, expect, it } from 'vitest';
import { lowerFirst } from './lowerFirst';

describe('lowerFirst', () => {
  it('should change first character of upper case to lower case', () => {
    expect(lowerFirst('Fred')).toEqual('fred');
  });

  it('should keep first character of lower case unaltered', () => {
    expect(lowerFirst('fred')).toEqual('fred');
  });

  it('should keep all other characters unaltered', () => {
    expect(lowerFirst('FRED')).toEqual('fRED');
  });

  it('should lowercase an astral first character', () => {
    expect(lowerFirst('𐐀abc')).toEqual('𐐨abc');
  });

  it('should work with an empty string', () => {
    expect(lowerFirst('')).toEqual('');
  });

  it('should keep white space and not alter string', () => {
    expect(lowerFirst('  fred')).toEqual('  fred');
  });
});
