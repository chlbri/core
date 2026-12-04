import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.getString;

test('#01 => converts an integer literal', () =>
  expectTypeOf(fn(42)).toEqualTypeOf<'42'>());

test('#02 => converts a decimal literal', () =>
  expectTypeOf(fn(3.5)).toEqualTypeOf<'3.5'>());

test('#03 => converts a negative literal', () =>
  expectTypeOf(fn(-7)).toEqualTypeOf<'-7'>());
