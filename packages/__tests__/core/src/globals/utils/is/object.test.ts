import { isPlainObject } from '#utils/is/object';

class Custom {}

describe('#01 => isPlainObject', () => {
  test('#00 => is a function', () => expect(typeof isPlainObject).toBe('function'));
  test('#01 => accepts an empty object', () => expect(isPlainObject({})).toBe(true));

  test('#02 => accepts an object literal', () =>
    expect(isPlainObject({ a: 1, b: 'x' })).toBe(true));

  test('#03 => accepts an Object value', () => {
    expect(isPlainObject(Object())).toBe(true);
  });

  test('#04 => accepts a nested object', () => {
    expect(isPlainObject({ a: { b: 1 } })).toBe(true);
  });

  test('#05 => accepts an inherited plain object', () => {
    expect(isPlainObject(Object.create({}))).toBe(true);
  });

  test('#06 => rejects an array', () => expect(isPlainObject([])).toBe(false));
  test('#07 => rejects a Date', () => expect(isPlainObject(new Date())).toBe(false));

  test('#08 => rejects a class instance', () => {
    expect(isPlainObject(new Custom())).toBe(false);
  });

  test('#09 => rejects a function', () => {
    expect(isPlainObject(() => 1)).toBe(false);
  });

  test('#10 => rejects null', () => expect(isPlainObject(null)).toBe(false));

  test('#11 => rejects undefined', () =>
    expect(isPlainObject(undefined)).toBe(false));

  test('#12 => rejects a null prototype', () => {
    expect(isPlainObject(Object.create(null))).toBeUndefined();
  });

  test('#13 => rejects a custom toString tag', () => {
    expect(isPlainObject({ [Symbol.toStringTag]: 'Custom' })).toBe(false);
  });

  test('#14 => rejects an overridden constructor', () => {
    expect(isPlainObject({ constructor: null })).toBeNull();
  });

  test('#15 => rejects a primitive', () => expect(isPlainObject(1)).toBe(false));
});
