import * as _castings from '@bemedev/core/lib/globals/castings';

const type = _castings.objects.type;

describe('#01 => type', () => {
  test('#01 => equals the Object constructor', () => expect(type).toBe(Object));
  test('#02 => creates an empty object', () => expect(type()).toEqual({}));

  test('#03 => returns an object by reference', () => {
    const object = { a: 1 };
    expect(type(object)).toBe(object);
  });

  test('#04 => wraps a primitive', () => expect(type(1)).toEqual(new Number(1)));

  test('#05 => returns an array by reference', () => {
    const array = ['a', 1];
    expect(type(array)).toBe(array);
  });
});
