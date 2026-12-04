import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.date;

describe('#01 => date cast', () => {
  const value = new Date('2020-01-01');

  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps the reference', () => expect(fn(value)).toBe(value));
  test('#03 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));

  test('#04 => dynamic keeps the reference', () =>
    expect(fn.dynamic(value)).toBe(value));

  test('#05 => supports an invalid date', () =>
    expect(fn(new Date('z'))).toBeInstanceOf(Date));
});
