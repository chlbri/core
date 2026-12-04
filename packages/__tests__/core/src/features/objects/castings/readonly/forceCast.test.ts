import * as _castings from '@bemedev/core/lib/globals/castings';

const forceCast = _castings.objects.readonly.forceCast;

describe('#01 => readonly forceCast', () => {
  test('#01 => returns the same reference', () => {
    const object = { a: 1 };
    expect(forceCast(object)).toBe(object);
  });

  test('#02 => freezes the object', () =>
    expect(Object.isFrozen(forceCast({ a: 1 }))).toBe(true));

  test('#03 => casts a primitive without failing', () =>
    expect(forceCast(1) as unknown).toBe(1));

  test('#04 => freezes an array', () =>
    expect(Object.isFrozen(forceCast([1]))).toBe(true));

  test('#05 => does not freeze nested objects', () => {
    const object = forceCast<{ nested: object }>({ nested: { a: 1 } });
    expect(Object.isFrozen(object.nested)).toBe(false);
  });
});
