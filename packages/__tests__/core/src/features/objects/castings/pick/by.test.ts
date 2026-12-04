import * as _castings from '@bemedev/core/lib/globals/castings';

const by = _castings.objects.pick.by;

describe('#01 => pick by', () => {
  test('#01 => keeps the listed values', () =>
    expect(by({ a: 1, b: 2, c: 1 }, 1)).toEqual({ a: 1, c: 1 }));

  test('#02 => keeps nothing without values', () =>
    expect(by({ a: 1, b: 2 })).toEqual({}));

  test('#03 => ignores an absent value', () => expect(by({ a: 1 }, 9)).toEqual({}));

  test('#04 => keeps falsy values when listed', () =>
    expect(by({ a: 0, b: null }, 0, null)).toEqual({ a: 0, b: null }));

  test('#05 => keeps duplicated values', () =>
    expect(by({ a: 'x', b: 'x' }, 'x')).toEqual({ a: 'x', b: 'x' }));

  test('#06 => does not traverse nested objects', () =>
    expect(by({ nested: { a: 1 } }, 1)).toEqual({}));

  test('#07 => returns a new object', () => {
    const object = { a: 1 };
    expect(by(object, 1)).not.toBe(object);
  });
});
