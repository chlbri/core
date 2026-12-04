import {
  PRIMITIVES,
  _unknown,
  add,
  castFn,
  destroy,
  expandFn,
  identity,
  init,
  isFn,
  isInstance,
  isPlainObject,
  isPrimitive,
  isPrimitiveObject,
  isTypeFn,
  lift,
  mergeIs,
  remove,
  softInit,
  typeFn,
} from '#core/index';

describe('#01 => public utilities', () => {
  test('#00 => _unknown is a function', () =>
    expect(typeof _unknown).toBe('function'));

  test('#01 => castFn is a function', () => expect(typeof castFn).toBe('function'));

  test('#02 => expandFn is a function', () =>
    expect(typeof expandFn).toBe('function'));

  test('#03 => identity is a function', () =>
    expect(typeof identity).toBe('function'));

  test('#04 => typeFn is a function', () => expect(typeof typeFn).toBe('function'));
  test('#05 => isFn is a function', () => expect(typeof isFn).toBe('function'));

  test('#06 => isTypeFn is a function', () =>
    expect(typeof isTypeFn).toBe('function'));

  test('#07 => isInstance is a function', () =>
    expect(typeof isInstance).toBe('function'));

  test('#08 => mergeIs is a function', () =>
    expect(typeof mergeIs).toBe('function'));

  test('#09 => isPlainObject is a function', () =>
    expect(typeof isPlainObject).toBe('function'));

  test('#10 => isPrimitive is a function', () =>
    expect(typeof isPrimitive).toBe('function'));

  test('#11 => isPrimitiveObject is a function', () =>
    expect(typeof isPrimitiveObject).toBe('function'));

  test('#12 => PRIMITIVES is an array', () =>
    expect(Array.isArray(PRIMITIVES)).toBe(true));
});

describe('#02 => scripts functions', () => {
  test('#00 => add is a function', () => expect(typeof add).toBe('function'));

  test('#01 => destroy is a function', () =>
    expect(typeof destroy).toBe('function'));

  test('#02 => init is a function', () => expect(typeof init).toBe('function'));
  test('#03 => lift is a function', () => expect(typeof lift).toBe('function'));
  test('#04 => remove is a function', () => expect(typeof remove).toBe('function'));

  test('#05 => softInit is a function', () =>
    expect(typeof softInit).toBe('function'));
});

describe('#03 => public behaviour', () => {
  test('#00 => _unknown returns the value', () =>
    expect(_unknown<number>(1)).toBe(1));

  test('#01 => identity returns the value', () => expect(identity(1)).toBe(1));

  test('#02 => castFn returns a cast', () => {
    const cast = castFn<number>()();
    expect(cast.forceCast('a')).toBe('a');
  });

  test('#03 => typeFn type is undefined', () => {
    expect(typeFn<number>()().type).toBeUndefined();
  });

  test('#04 => expandFn attaches extensions', () => {
    const main = (value: number) => value;
    expect(expandFn(main, { label: 'x' }).label).toBe('x');
  });

  test('#05 => isPrimitive accepts null', () => {
    expect(isPrimitive(null)).toBe(true);
  });

  test('#06 => mergeIs accepts a value', () => {
    expect(mergeIs(1, 2)(1)).toBe(true);
  });

  test('#07 => PRIMITIVES contains null', () => {
    expect(PRIMITIVES).toContain('null');
  });
});
