import {
  PRIMITIVES,
  _unknown,
  castFn,
  expandFn,
  identity,
  isFn,
  isInstance,
  isPlainObject,
  isPrimitive,
  isPrimitiveObject,
  isTypeFn,
  mergeIs,
  typeFn,
} from '#utils/index';

describe('#01 => core utilities', () => {
  test('#00 => _unknown is a function', () =>
    expect(typeof _unknown).toBe('function'));

  test('#01 => castFn is a function', () => expect(typeof castFn).toBe('function'));

  test('#02 => expandFn is a function', () =>
    expect(typeof expandFn).toBe('function'));

  test('#03 => identity is a function', () =>
    expect(typeof identity).toBe('function'));

  test('#04 => typeFn is a function', () => expect(typeof typeFn).toBe('function'));
});

describe('#02 => guards', () => {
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

describe('#03 => constants', () => {
  test('#00 => PRIMITIVES is an array', () =>
    expect(Array.isArray(PRIMITIVES)).toBe(true));

  test('#01 => PRIMITIVES has seven entries', () =>
    expect(PRIMITIVES).toHaveLength(7));
});

describe('#04 => re-exported wiring', () => {
  test('#00 => identity works', () => expect(identity(1)).toBe(1));

  test('#01 => castFn works', () => {
    const cast = castFn<number>()();
    expect(cast.forceCast('a')).toBe('a');
  });

  test('#02 => expandFn works', () => {
    const main = (value: number) => value;
    expect(expandFn(main, { label: 'x' }).label).toBe('x');
  });

  test('#03 => typeFn works', () => {
    expect(typeFn<number>()().type).toBeUndefined();
  });

  test('#04 => isPrimitive works', () => expect(isPrimitive(null)).toBe(true));

  test('#05 => isPrimitiveObject works', () => {
    expect(isPrimitiveObject({ a: 1 })).toBe(true);
  });
});
