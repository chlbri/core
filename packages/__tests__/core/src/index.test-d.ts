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
import type { Primitive, PrimitiveObject } from '#types';

describe('#01 => public utility types', () => {
  test('#01 => _unknown casts', () =>
    expectTypeOf(_unknown<number>('a')).toEqualTypeOf<number>());

  test('#02 => identity keeps the input type', () =>
    expectTypeOf(identity(1)).toEqualTypeOf<number>());

  test('#03 => castFn forceCast returns the target', () =>
    expectTypeOf(castFn<number>()().forceCast('a')).toEqualTypeOf<number>());

  test('#04 => typeFn exposes the target type', () =>
    expectTypeOf(typeFn<number>()().type).toEqualTypeOf<number>());

  test('#05 => expandFn attaches extensions', () => {
    const main = (value: number) => value;
    expectTypeOf(expandFn(main, { label: 'x' }).label).toEqualTypeOf<'x'>();
  });
});

describe('#02 => public guard types', () => {
  test('#01 => isFn narrows to its check', () =>
    expectTypeOf(isFn('string')).toEqualTypeOf<
      (value?: unknown) => value is 'string'
    >());

  test('#02 => isTypeFn narrows to the primitive', () =>
    expectTypeOf(isTypeFn('number')).toEqualTypeOf<
      (value?: unknown) => value is number
    >());

  test('#03 => isInstance narrows to the constructor', () =>
    expectTypeOf(isInstance(Date)).toEqualTypeOf<
      (value?: unknown) => value is DateConstructor
    >());

  test('#04 => mergeIs narrows to the checked values', () =>
    expectTypeOf(mergeIs(1, 2)).toEqualTypeOf<
      (value?: unknown) => value is 1 | 2
    >());

  test('#05 => isPlainObject narrows to object', () =>
    expectTypeOf(isPlainObject).toEqualTypeOf<(value?: any) => value is object>());

  test('#06 => isPrimitive narrows to Primitive', () =>
    expectTypeOf(isPrimitive).toEqualTypeOf<
      (value?: unknown) => value is Primitive
    >());

  test('#07 => isPrimitiveObject narrows to PrimitiveObject', () =>
    expectTypeOf(isPrimitiveObject).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());
});

describe('#03 => public constants types', () => {
  test('#01 => PRIMITIVES is the readonly tuple', () =>
    expectTypeOf(PRIMITIVES).toEqualTypeOf<
      readonly [
        'string',
        'number',
        'boolean',
        'bigint',
        'symbol',
        'undefined',
        'null',
      ]
    >());

  test('#02 => PRIMITIVES has seven elements', () =>
    expectTypeOf(PRIMITIVES.length).toEqualTypeOf<7>());
});

describe('#04 => scripts function types', () => {
  test('#01 => add is a function', () => expectTypeOf(add).toBeFunction());

  test('#02 => add accepts files', () =>
    expectTypeOf(add).toBeCallableWith({ files: ['a.ts'] }));

  test('#03 => destroy is a zero argument function', () =>
    expectTypeOf(destroy).toEqualTypeOf<() => void>());

  test('#04 => init accepts options', () =>
    expectTypeOf(init).toBeCallableWith({ root: 'src', json: 'a.json' }));

  test('#05 => lift accepts exceptions', () =>
    expectTypeOf(lift).toBeCallableWith({ exceptions: [] }));

  test('#06 => remove accepts files', () =>
    expectTypeOf(remove).toBeCallableWith({ files: 'a.ts' }));

  test('#07 => remove accepts no options', () =>
    expectTypeOf(remove).toBeCallableWith());

  test('#08 => softInit accepts options', () =>
    expectTypeOf(softInit).toBeCallableWith({ root: 'src' }));
});
