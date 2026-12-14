/**
 * Converts the first character of string to upper case.
 *
 * @param str - The string that is to be changed
 * @returns The converted string.
 *
 * @example
 * const convertedStr1 = upperFirst('fred') // returns 'Fred'
 * const convertedStr2 = upperFirst('Fred') // returns 'Fred'
 * const convertedStr3 = upperFirst('FRED') // returns 'FRED'
 */
export function upperFirst(str: string): string {
  if (str.length === 0) {
    return str;
  }
  // The first character may be an astral code point (a surrogate pair),
  // so it cannot be taken as a single UTF-16 code unit.
  const first = String.fromCodePoint(str.codePointAt(0) as number);
  return first.toUpperCase() + str.slice(first.length);
}
