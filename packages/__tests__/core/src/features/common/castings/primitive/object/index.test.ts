import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.object;

describe('#01 => primitive object cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#03 => keeps the array reference', () => {
    const value = [1, 'a'];
    expect(fn(value)).toBe(value);
  });

  test('#04 => keeps a primitive', () => expect(fn(1)).toBe(1));
  test('#05 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));
  test('#06 => dynamic keeps a value', () => expect(fn.dynamic(1)).toBe(1));
});
