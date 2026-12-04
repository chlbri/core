import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.date.is;

describe('#01 => date is guard', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => accepts a Date', () => expect(fn(new Date('2020-01-01'))).toBe(true));
  test('#03 => accepts an invalid Date', () => expect(fn(new Date('z'))).toBe(true));
  test('#04 => rejects a string', () => expect(fn('2020-01-01')).toBe(false));
  test('#05 => rejects a number', () => expect(fn(0)).toBe(false));
  test('#06 => rejects null', () => expect(fn(null)).toBe(false));
  test('#07 => rejects an object', () => expect(fn({})).toBe(false));
});
