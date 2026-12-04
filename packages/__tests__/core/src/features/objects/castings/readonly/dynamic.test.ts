import * as _castings from '@bemedev/core/lib/globals/castings';

const dynamic = _castings.objects.readonly.dynamic;

describe('#01 => readonly dynamic', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(dynamic(object)).toBe(object);
  });

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(dynamic({ a: 1 }))).toBe(true));

  test('#03 => keeps the values', () => expect(dynamic({ a: 1 })).toEqual({ a: 1 }));

  test('#04 => freezes an array', () =>
    expect(Object.isFrozen(dynamic([1, 2]))).toBe(true));

  test('#05 => does not freeze nested objects', () => {
    const object = dynamic({ nested: { a: 1 } });
    expect(Object.isFrozen(object.nested)).toBe(false);
  });
});
