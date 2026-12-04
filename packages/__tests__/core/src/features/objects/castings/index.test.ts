import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.objects;

describe('#01 => castings index', () => {
  const object = { a: 1 };

  test('#00 => returns the same reference', () => expect(fn(object)).toBe(object));
  test('#01 => returns an object', () => expect(typeof fn(object)).toBe('object'));

  test('#02 => forceCast returns the same reference', () =>
    expect(fn.forceCast(object)).toBe(object));

  test('#03 => forceCast casts a primitive', () =>
    expect(fn.forceCast(1) as unknown).toBe(1));

  test('#04 => dynamic returns the same reference', () =>
    expect(fn.dynamic(object)).toBe(object));

  test('#05 => dynamic keeps the values', () =>
    expect(fn.dynamic({ b: 2 })).toEqual({ b: 2 }));
});
