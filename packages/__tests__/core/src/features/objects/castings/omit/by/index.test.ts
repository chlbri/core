import * as _castings from '@bemedev/core/lib/globals/castings';

const by = _castings.objects.omit.by;

describe('#01 => omit by', () => {
  test('#01 => removes the listed values', () =>
    expect(by({ a: 1, b: 2, c: 1 }, 1)).toEqual({ b: 2 }));

  test('#02 => keeps the unlisted values', () =>
    expect(by({ a: 1, b: 2 }, 2)).toEqual({ a: 1 }));

  test('#03 => returns a copy without values', () =>
    expect(by({ a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));

  test('#04 => removes falsy values when listed', () =>
    expect(by({ a: 0, b: 1 }, 0)).toEqual({ b: 1 }));

  test('#05 => ignores an absent value', () =>
    expect(by({ a: 1 }, 9)).toEqual({ a: 1 }));

  test('#06 => does not traverse nested objects', () =>
    expect(by({ nested: { a: 1 } }, 1)).toEqual({ nested: { a: 1 } }));

  test('#07 => returns a new object', () => {
    const object = { a: 1 };
    expect(by(object)).not.toBe(object);
  });
});
