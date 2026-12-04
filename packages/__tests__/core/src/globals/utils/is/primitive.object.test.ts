import { isPrimitiveObject } from '#utils/is/primitive.object';

class Custom {}

describe('#01 => isPrimitiveObject', () => {
  test('#00 => is a function', () =>
    expect(typeof isPrimitiveObject).toBe('function'));

  test('#01 => accepts a number', () => expect(isPrimitiveObject(1)).toBe(true));
  test('#02 => accepts a string', () => expect(isPrimitiveObject('a')).toBe(true));
  test('#03 => accepts a boolean', () => expect(isPrimitiveObject(true)).toBe(true));
  test('#04 => accepts a bigint', () => expect(isPrimitiveObject(1n)).toBe(true));

  test('#05 => accepts a symbol', () =>
    expect(isPrimitiveObject(Symbol('a'))).toBe(true));

  test('#06 => accepts undefined', () =>
    expect(isPrimitiveObject(undefined)).toBe(true));

  test('#07 => accepts null', () => expect(isPrimitiveObject(null)).toBe(true));

  test('#08 => accepts an empty object', () =>
    expect(isPrimitiveObject({})).toBe(true));

  test('#09 => accepts an empty array', () =>
    expect(isPrimitiveObject([])).toBe(true));

  test('#10 => accepts an array of primitives', () => {
    expect(isPrimitiveObject([1, 'a', true])).toBe(true);
  });

  test('#11 => accepts nested arrays', () => {
    expect(isPrimitiveObject([1, [2, [3]]])).toBe(true);
  });

  test('#12 => accepts nested objects', () => {
    expect(isPrimitiveObject({ a: { b: 1 } })).toBe(true);
  });

  test('#13 => accepts objects with arrays', () => {
    expect(isPrimitiveObject({ a: [1, { b: 2 }] })).toBe(true);
  });

  test('#14 => accepts undefined values', () => {
    expect(isPrimitiveObject({ a: undefined })).toBe(true);
  });

  test('#15 => rejects a function', () => {
    expect(isPrimitiveObject(() => 1)).toBe(false);
  });

  test('#16 => rejects an object with a function', () => {
    expect(isPrimitiveObject({ a: () => 1 })).toBe(false);
  });

  test('#17 => rejects an array with a function', () => {
    expect(isPrimitiveObject([1, () => 1])).toBe(false);
  });

  test('#18 => rejects a Date', () => {
    expect(isPrimitiveObject(new Date())).toBe(false);
  });

  test('#19 => rejects an object with a Date', () => {
    expect(isPrimitiveObject({ a: new Date() })).toBe(false);
  });

  test('#20 => rejects a class instance', () => {
    expect(isPrimitiveObject(new Custom())).toBe(false);
  });

  test('#21 => rejects a null prototype object', () => {
    expect(isPrimitiveObject(Object.create(null))).toBe(false);
  });

  test('#22 => ignores inherited properties', () => {
    expect(isPrimitiveObject(Object.create({ bad: () => 1 }))).toBe(true);
  });

  test('#23 => ignores symbol keys', () => {
    expect(isPrimitiveObject({ [Symbol('bad')]: () => 1 })).toBe(true);
  });

  test('#24 => rejects a deeply nested function', () => {
    expect(isPrimitiveObject({ a: [{ b: () => 1 }] })).toBe(false);
  });
});
