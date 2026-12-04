import * as _castings from '@bemedev/core/lib/globals/castings';

const freeze = _castings.arrays.freeze;

describe('#01 => freeze', () => {
  const frozen = freeze(1, 2, 3);

  test('#00 => keeps the values', () => expect(frozen).toEqual([1, 2, 3]));
  test('#01 => returns an array', () => expect(Array.isArray(frozen)).toBe(true));
  test('#02 => freezes the tuple', () => expect(Object.isFrozen(frozen)).toBe(true));

  test('#03 => throws when mutating', () => {
    expect(() => {
      (frozen as unknown as number[])[0] = 9;
    }).toThrow();
  });

  test('#04 => freezes an empty tuple', () =>
    expect(Object.isFrozen(freeze())).toBe(true));

  test('#05 => freezes a string tuple', () =>
    expect(Object.isFrozen(freeze('a', 'b'))).toBe(true));
});
