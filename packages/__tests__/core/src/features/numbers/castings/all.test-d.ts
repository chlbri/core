import type { Digit } from '@bemedev/core/lib/features/numbers/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.numbers;

test('#01 => main call returns a number', () =>
  expectTypeOf(castings(1)).toEqualTypeOf<number>());

test('#02 => forceCast returns a number', () =>
  expectTypeOf(castings.forceCast('a')).toEqualTypeOf<number>());

test('#03 => dynamic keeps a number literal', () =>
  expectTypeOf(castings.dynamic(1)).toEqualTypeOf<1>());

test('#04 => is returns a boolean', () =>
  expectTypeOf(castings.is(1)).toEqualTypeOf<boolean>());

test('#05 => is narrows to number', () => {
  const value: unknown = 1;
  if (castings.is(value)) expectTypeOf(value).toEqualTypeOf<number>();
});

test('#06 => getString converts a number', () =>
  expectTypeOf(castings.getString(42)).toEqualTypeOf<'42'>());

test('#07 => digit returns a Digit', () =>
  expectTypeOf(castings.digit()(5)).toEqualTypeOf<Digit>());

test('#08 => digit is returns a boolean', () =>
  expectTypeOf(castings.digit().is(5)).toEqualTypeOf<boolean>());

test('#09 => type is NumberConstructor', () =>
  expectTypeOf(castings.type).toEqualTypeOf<NumberConstructor>());

test('#10 => ZERO is a number', () =>
  expectTypeOf(castings.ZERO).toEqualTypeOf<number>());

test('#11 => ONE is a number', () =>
  expectTypeOf(castings.ONE).toEqualTypeOf<number>());

test('#12 => MINUS_1 is a number', () =>
  expectTypeOf(castings.MINUS_1).toEqualTypeOf<number>());

test('#13 => bigint returns a bigint', () =>
  expectTypeOf(castings.bigint(1n)).toEqualTypeOf<bigint>());

test('#14 => bigint is returns a boolean', () =>
  expectTypeOf(castings.bigint.is(1n)).toEqualTypeOf<boolean>());
