import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.never;

describe('#01 => never cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));

  test('#03 => dynamic keeps a value', () =>
    expect(fn.dynamic(null as never)).toBe(null));

  test('#04 => main keeps a value', () => expect(fn('a' as never)).toBe('a'));

  test('#05 => is accepts an Error', () => expect(fn.is(new Error('x'))).toBe(true));
  test('#06 => is rejects a string', () => expect(fn.is('x')).toBe(false));
  test('#07 => is rejects null', () => expect(fn.is(null)).toBe(false));
});
