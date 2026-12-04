import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers;

test('#01 => main call returns a number', () =>
  expectTypeOf(fn(1)).toEqualTypeOf<number>());

test('#02 => main call without argument returns a number', () =>
  expectTypeOf(fn()).toEqualTypeOf<number>());

test('#03 => forceCast returns a number', () =>
  expectTypeOf(fn.forceCast('a')).toEqualTypeOf<number>());

test('#04 => dynamic keeps a number literal', () =>
  expectTypeOf(fn.dynamic(1)).toEqualTypeOf<1>());

test('#05 => is is true for a number', () =>
  expectTypeOf(fn.is(1)).toEqualTypeOf<true>());

test('#06 => is is false for a string', () =>
  expectTypeOf(fn.is('a')).toEqualTypeOf<false>());

test('#07 => type is a number', () => expectTypeOf(fn.type).toEqualTypeOf<number>());
