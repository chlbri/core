import * as _castings from '@bemedev/core/lib/globals/castings';

const deep = _castings.objects.readonly.deep;

describe('#01 => readonly deep', () => {
  const nested = { b: 2 };
  const object = { a: 1, nested };
  const frozen = deep(object);

  test('#00 => returns the same reference', () => expect(frozen).toBe(object));

  test('#01 => freezes the object', () =>
    expect(Object.isFrozen(frozen)).toBe(true));

  test('#02 => keeps the values', () => expect(frozen).toEqual({ a: 1, nested }));

  test('#03 => does not freeze nested objects', () =>
    expect(Object.isFrozen(frozen.nested)).toBe(false));

  test('#04 => freezes an empty object', () =>
    expect(Object.isFrozen(deep({}))).toBe(true));

  test('#05 => throws when mutating', () => {
    expect(() => {
      (frozen as { a: number }).a = 9;
    }).toThrow();
  });
});
