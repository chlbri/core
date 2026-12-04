import * as _castings from '@bemedev/core/lib/globals/castings';

const compareAll = _castings.strings.length.compare;

test('#01 => returns -1 when shorter', () =>
  expectTypeOf(compareAll('ab', 'abc')).toEqualTypeOf<-1>());

test('#02 => returns 0 when equal', () =>
  expectTypeOf(compareAll('ab', 'cd')).toEqualTypeOf<0>());

test('#03 => returns 1 when longer', () =>
  expectTypeOf(compareAll('abc', 'a')).toEqualTypeOf<1>());

test('#04 => low returns a number', () =>
  expectTypeOf(compareAll.low('ab', 'abc')).toEqualTypeOf<number>());

test('#05 => number returns the comparison', () =>
  expectTypeOf(compareAll.number(2, 'ab')).toEqualTypeOf<0>());

test('#06 => number low returns a number', () =>
  expectTypeOf(compareAll.number.low('ab', 2)).toEqualTypeOf<number>());

test('#07 => number typed returns the comparison', () =>
  expectTypeOf(compareAll.number(2, 'abc')).toEqualTypeOf<1>());
