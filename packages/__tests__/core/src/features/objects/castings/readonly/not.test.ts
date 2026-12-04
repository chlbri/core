import * as _castings from '@bemedev/core/lib/globals/castings';

const not = _castings.objects.readonly.not;

describe('#01 => readonly not', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });

  test('#02 => keeps the values', () => expect(not({ a: 1 })).toEqual({ a: 1 }));

  test('#03 => keeps a frozen object frozen', () => {
    const object = Object.freeze({ a: 1 });
    expect(Object.isFrozen(not(object))).toBe(true);
  });

  test('#04 => keeps a mutable object mutable', () => {
    const object = { a: 1 };
    expect(Object.isFrozen(not(object))).toBe(false);
  });

  test('#05 => keeps literal values', () => {
    const object = not({ a: 'x' } as const);
    expect(object.a).toBe('x');
  });
});
