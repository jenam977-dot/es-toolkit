/**
 * Converts the first character of string to lower case.
 *
 * @param str - The string that is to be changed
 * @returns The converted string.
 *
 * @example
 * const convertedStr1 = lowerFirst('fred') // returns 'fred'
 * const convertedStr2 = lowerFirst('Fred') // returns 'fred'
 * const convertedStr3 = lowerFirst('FRED') // returns 'fRED'
 */
export function lowerFirst(str: string): string {
  if (str.length === 0) {
    return str;
  }
  const first = String.fromCodePoint(str.codePointAt(0) as number);
  return first.toLowerCase() + str.slice(first.length);
}
