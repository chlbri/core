import { arrays, common, numbers, objects, strings } from '#core/globals/typings';
import type { Digit, Email, Letters } from '#types';

describe('#01 => arrays typings types', () => {
  test('#01 => infers an unknown array', () =>
    expectTypeOf(arrays([1, 2])).toEqualTypeOf<unknown[]>());

  test('#02 => forceCast returns an unknown array', () =>
    expectTypeOf(arrays.forceCast('a')).toEqualTypeOf<Array<unknown>>());

  test('#03 => type is the array type', () =>
    expectTypeOf(arrays.type).toEqualTypeOf<Array<unknown>>());

  test('#04 => is is true for arrays', () =>
    expectTypeOf(arrays.is([])).toEqualTypeOf<true>());

  test('#05 => is is false for other values', () =>
    expectTypeOf(arrays.is(1)).toEqualTypeOf<false>());

  test('#06 => low collects the element type', () =>
    expectTypeOf(arrays.low(1, 2)).toEqualTypeOf<number[]>());

  test('#07 => _length returns the literal length', () =>
    expectTypeOf(arrays._length([1, 2])).toEqualTypeOf<2>());

  test('#08 => toArray wraps a value', () =>
    expectTypeOf(arrays.toArray(1)).toEqualTypeOf<
      ReadonlyArray<number> | number[]
    >());
});

describe('#02 => common typings types', () => {
  test('#01 => returns unknown', () =>
    expectTypeOf(common('x')).toEqualTypeOf<unknown>());

  test('#02 => forceCast returns unknown', () =>
    expectTypeOf(common.forceCast('a')).toEqualTypeOf<unknown>());

  test('#03 => type is unknown', () =>
    expectTypeOf(common.type).toEqualTypeOf<unknown>());

  test('#04 => is is true for unknown', () =>
    expectTypeOf(common.is(1)).toEqualTypeOf<true>());

  test('#05 => never is never', () =>
    expectTypeOf(common.never()).toEqualTypeOf<never>());

  test('#06 => const keeps the literal', () =>
    expectTypeOf(common.const('a')).toEqualTypeOf<'a'>());

  test('#07 => undefiny adds undefined', () =>
    expectTypeOf(common.undefiny(1)).toEqualTypeOf<number | undefined>());
});

describe('#03 => numbers typings types', () => {
  test('#01 => returns number', () =>
    expectTypeOf(numbers(1)).toEqualTypeOf<number>());

  test('#02 => type is number', () =>
    expectTypeOf(numbers.type).toEqualTypeOf<number>());

  test('#03 => getString stringifies', () =>
    expectTypeOf(numbers.getString(42)).toEqualTypeOf<'42'>());

  test('#04 => digit returns a digit', () =>
    expectTypeOf(numbers.digit.type).toEqualTypeOf<Digit>());

  test('#05 => ZERO returns zero', () =>
    expectTypeOf(numbers.ZERO()).toEqualTypeOf<0>());

  test('#06 => ONE returns one', () =>
    expectTypeOf(numbers.ONE()).toEqualTypeOf<1>());

  test('#07 => MINUS_1 returns minus one', () =>
    expectTypeOf(numbers.MINUS_1()).toEqualTypeOf<-1>());
});

describe('#04 => objects typings types', () => {
  test('#01 => returns object', () =>
    expectTypeOf(objects({ a: 1 })).toEqualTypeOf<object>());

  test('#02 => type is object', () =>
    expectTypeOf(objects.type).toEqualTypeOf<object>());

  test('#03 => keys returns the key array', () =>
    expectTypeOf(objects.keys({ a: 1 })).toEqualTypeOf<'a'[]>());

  test('#04 => keys.union returns the key union', () =>
    expectTypeOf(objects.keys.union({ a: 1 })).toEqualTypeOf<'a'>());

  test('#05 => values returns the value array', () =>
    expectTypeOf(objects.values({ a: 1 })).toEqualTypeOf<number[]>());

  test('#06 => values.union returns the value union', () =>
    expectTypeOf(objects.values.union({ a: 1 })).toEqualTypeOf<number>());

  test('#07 => entries returns the entries', () =>
    expectTypeOf(objects.entries({ a: 1 })).toEqualTypeOf<['a', number][]>());

  test('#08 => byKey reads a property type', () =>
    expectTypeOf(objects.byKey({ a: 1 }, 'a')).toEqualTypeOf<number>());

  test('#09 => reverse swaps keys and values', () =>
    expectTypeOf(objects.reverse({ a: 1 })).toEqualTypeOf<Record<number, 'a'>>());
});

describe('#05 => strings typings types', () => {
  test('#01 => returns string', () =>
    expectTypeOf(strings('a')).toEqualTypeOf<string>());

  test('#02 => type is string', () =>
    expectTypeOf(strings.type).toEqualTypeOf<string>());

  test('#03 => getLength returns a number', () =>
    expectTypeOf(strings.getLength('abc')).toEqualTypeOf<number>());

  test('#04 => join returns the joined literal', () =>
    expectTypeOf(strings.join('-', 'a', 'b')).toEqualTypeOf<'a-b'>());

  test('#05 => add wraps the value', () =>
    expectTypeOf(strings.add('b', 'a', 'c')).toEqualTypeOf<'abc'>());

  test('#06 => contains returns true', () =>
    expectTypeOf(strings.contains('abc', 'b')).toEqualTypeOf<true>());

  test('#07 => email type is the email shape', () =>
    expectTypeOf(strings.email.type).toEqualTypeOf<Email>());

  test('#08 => letters type is the letters union', () =>
    expectTypeOf(strings.letters.type).toEqualTypeOf<Letters>());

  test('#09 => instance type is the String wrapper', () =>
    expectTypeOf(strings.instance.type).toEqualTypeOf<String>());
});
