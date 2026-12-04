import * as _castings from '@bemedev/core/lib/globals/castings';

const forceCast = _castings.arrays.forceCast;

describe('#01 => forceCast', () => {
  const value = [1, 2, 3];

  test('#00 => starts from an array', () => expect(Array.isArray(value)).toBe(true));

  test('#01 => returns the same array reference', () =>
    expect(forceCast<number>(value)).toBe(value));

  test('#02 => returns a non-array untouched', () => {
    const object = { a: 1 };
    expect(forceCast<number>(object) as unknown).toBe(object);
  });

  test('#03 => returns undefined untouched', () =>
    expect(forceCast<number>(undefined) as unknown).toBe(undefined));

  test('#04 => returns null untouched', () =>
    expect(forceCast<number>(null) as unknown).toBe(null));

  test('#05 => returns a primitive untouched', () =>
    expect(forceCast<number>(42) as unknown).toBe(42));
});
