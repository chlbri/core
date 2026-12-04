import * as _castings from '@bemedev/core/lib/globals/castings';

const not = _castings.objects.readonly.deep.not;

describe('#01 => readonly deep not', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });

  test('#02 => keeps the values', () =>
    expect(not({ a: 1, nested: { b: 2 } })).toEqual({ a: 1, nested: { b: 2 } }));

  test('#03 => keeps a frozen object frozen', () => {
    const object = Object.freeze({ a: 1 });
    expect(Object.isFrozen(not(object))).toBe(true);
  });

  test('#04 => keeps a mutable object mutable', () => {
    const object = { a: 1 };
    expect(Object.isFrozen(not(object))).toBe(false);
  });

  test('#05 => keeps nested references', () => {
    const nested = { b: 2 };
    expect(not({ a: 1, nested }).nested).toBe(nested);
  });
});
