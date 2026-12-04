import {
  PRIMITIVES,
  isFn,
  isInstance,
  isPlainObject,
  isPrimitive,
  isPrimitiveObject,
  isTypeFn,
  mergeIs,
} from '#utils/is';

describe('#01 => guards', () => {
  test('#00 => isFn is a function', () => expect(typeof isFn).toBe('function'));

  test('#01 => isTypeFn is a function', () =>
    expect(typeof isTypeFn).toBe('function'));

  test('#02 => isInstance is a function', () =>
    expect(typeof isInstance).toBe('function'));

  test('#03 => mergeIs is a function', () =>
    expect(typeof mergeIs).toBe('function'));

  test('#04 => isPlainObject is a function', () =>
    expect(typeof isPlainObject).toBe('function'));

  test('#05 => isPrimitive is a function', () =>
    expect(typeof isPrimitive).toBe('function'));

  test('#06 => isPrimitiveObject is a function', () =>
    expect(typeof isPrimitiveObject).toBe('function'));
});

describe('#02 => PRIMITIVES', () => {
  test('#00 => is an array', () => expect(Array.isArray(PRIMITIVES)).toBe(true));
  test('#01 => has seven entries', () => expect(PRIMITIVES).toHaveLength(7));
});

describe('#03 => wiring', () => {
  test('#00 => isFn works', () => expect(isFn('string')('a')).toBe(true));
  test('#01 => isTypeFn works', () => expect(isTypeFn('number')(1)).toBe(true));

  test('#02 => isInstance works', () => {
    expect(isInstance(Date)(new Date())).toBe(true);
  });

  test('#03 => mergeIs works', () => expect(mergeIs(1, 2)(1)).toBe(true));
  test('#04 => isPlainObject works', () => expect(isPlainObject({})).toBe(true));
  test('#05 => isPrimitive works', () => expect(isPrimitive(null)).toBe(true));

  test('#06 => isPrimitiveObject works', () => {
    expect(isPrimitiveObject({ a: [1] })).toBe(true);
  });
});
