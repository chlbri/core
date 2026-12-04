import * as _castings from '@bemedev/core/lib/globals/castings';

const lengthAll = _castings.strings.length;

test('#01 => main returns a number', () =>
  expectTypeOf(lengthAll('abc')).toEqualTypeOf<number>());

test('#02 => low returns a number', () =>
  expectTypeOf(lengthAll.low('abc')).toEqualTypeOf<number>());

test('#03 => typed returns a number', () =>
  expectTypeOf(lengthAll.typed('ab')).toEqualTypeOf<number>());

test('#04 => compare returns the comparison', () =>
  expectTypeOf(lengthAll.compare('ab', 'abc')).toEqualTypeOf<-1>());

test('#05 => exact.is returns a boolean', () =>
  expectTypeOf(lengthAll.exact.is(2, 'ab')).toEqualTypeOf<boolean>());

test('#06 => min.is returns a boolean', () =>
  expectTypeOf(lengthAll.min.is(1, 'ab')).toEqualTypeOf<boolean>());

test('#07 => max.is returns a boolean', () =>
  expectTypeOf(lengthAll.max.is(3, 'ab')).toEqualTypeOf<boolean>());

test('#08 => range.exclusive.is returns a boolean', () =>
  expectTypeOf(lengthAll.range.exclusive.is(1, 3, 'ab')).toEqualTypeOf<boolean>());

test('#09 => range.inclusive.is returns a boolean', () =>
  expectTypeOf(lengthAll.range.inclusive.is(1, 3, 'ab')).toEqualTypeOf<boolean>());
