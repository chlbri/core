import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.bigint;

test('#01 => main call returns a bigint', () =>
  expectTypeOf(fn(1n)).toEqualTypeOf<bigint>());

test('#02 => is returns a boolean', () =>
  expectTypeOf(fn.is(1n)).toEqualTypeOf<boolean>());
