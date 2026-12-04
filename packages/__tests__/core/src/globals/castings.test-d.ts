import { arrays, common, numbers, objects, strings } from '#core/globals/castings';
import type { Digit, Letters, Primitive } from '#types';

describe('#01 => arrays types', () => {
  test('#01 => collects the element type', () =>
    expectTypeOf(arrays(1, 2)).toEqualTypeOf<number[]>());

  test('#02 => forceCast returns the target array', () =>
    expectTypeOf(arrays.forceCast<number>('a')).toEqualTypeOf<number[]>());

  test('#03 => type is the Array constructor', () =>
    expectTypeOf(arrays.type).toEqualTypeOf<ArrayConstructor>());

  test('#04 => tuple keeps the literals', () =>
    expectTypeOf(arrays.tuple(1, 2)).toEqualTypeOf<readonly [1, 2]>());

  test('#05 => is is a guard', () =>
    expectTypeOf(arrays.is([1])).toEqualTypeOf<boolean>());
});

describe('#02 => common types', () => {
  test('#01 => returns the unknown type', () =>
    expectTypeOf(common('x')).toEqualTypeOf<unknown>());

  test('#02 => const keeps the literal', () =>
    expectTypeOf(common.const('a')).toEqualTypeOf<'a'>());

  test('#03 => identity keeps the input type', () =>
    expectTypeOf(common.identity(1)).toEqualTypeOf<number>());

  test('#04 => clone keeps the object type', () =>
    expectTypeOf(common.clone({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#05 => readonly makes properties readonly', () =>
    expectTypeOf(common.readonly({ a: 1 })).toEqualTypeOf<
      Readonly<{ a: number }>
    >());

  test('#06 => null casts to null', () =>
    expectTypeOf(common.null(null)).toEqualTypeOf<null>());

  test('#07 => primitive.is narrows to Primitive', () =>
    expectTypeOf(common.primitive.is).toEqualTypeOf<
      (value?: unknown) => value is Primitive
    >());
});

describe('#03 => numbers types', () => {
  test('#01 => returns the number type', () =>
    expectTypeOf(numbers(42)).toEqualTypeOf<number>());

  test('#02 => getString returns a string', () =>
    expectTypeOf(numbers.getString(42)).toEqualTypeOf<'42'>());

  test('#03 => digit returns a digit', () =>
    expectTypeOf(numbers.digit()(5)).toEqualTypeOf<Digit>());

  test('#04 => ZERO is a number', () =>
    expectTypeOf(numbers.ZERO).toEqualTypeOf<number>());

  test('#05 => bigint returns a bigint', () =>
    expectTypeOf(numbers.bigint(1n)).toEqualTypeOf<bigint>());

  test('#06 => type is the Number constructor', () =>
    expectTypeOf(numbers.type).toEqualTypeOf<NumberConstructor>());
});

describe('#04 => objects types', () => {
  test('#01 => returns the object type', () =>
    expectTypeOf(objects({ a: 1 })).toEqualTypeOf<object>());

  test('#02 => keys returns the key array', () =>
    expectTypeOf(objects.keys({ a: 1 })).toEqualTypeOf<'a'[]>());

  test('#03 => values returns the value array', () =>
    expectTypeOf(objects.values({ a: 1 })).toEqualTypeOf<number[]>());

  test('#04 => entries returns the entries', () =>
    expectTypeOf(objects.entries({ a: 1 })).toEqualTypeOf<['a', number][]>());

  test('#05 => reverse swaps keys and values', () =>
    expectTypeOf(objects.reverse({ a: 1 })).toEqualTypeOf<Record<number, 'a'>>());

  test('#06 => trueObject.is narrows to object', () =>
    expectTypeOf(objects.trueObject.is).toEqualTypeOf<
      (value?: any) => value is object
    >());
});

describe('#05 => strings types', () => {
  test('#01 => returns the string type', () =>
    expectTypeOf(strings('a')).toEqualTypeOf<string>());

  test('#02 => startsWith returns a boolean', () =>
    expectTypeOf(strings.startsWith('abc', 'ab')).toEqualTypeOf<boolean>());

  test('#03 => join returns the joined literal', () =>
    expectTypeOf(strings.join('-', 'a', 'b')).toEqualTypeOf<'a-b'>());

  test('#04 => splitBy returns the split tuple', () =>
    expectTypeOf(strings.splitBy('a.b')).toEqualTypeOf<['a', 'b']>());

  test('#05 => length returns a number', () =>
    expectTypeOf(strings.length('abc')).toEqualTypeOf<number>());

  test('#06 => concat returns the concatenation', () =>
    expectTypeOf(strings.concat('a', 'b')).toEqualTypeOf<'a b'>());

  test('#07 => letters returns the letters union', () =>
    expectTypeOf(strings.letters('a')).toEqualTypeOf<Letters>());
});
