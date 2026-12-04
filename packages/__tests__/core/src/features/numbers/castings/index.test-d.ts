import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers;

test('#01 => main call returns a number', () =>
  expectTypeOf(fn(1)).toEqualTypeOf<number>());

test('#02 => forceCast returns a number', () =>
  expectTypeOf(fn.forceCast('a')).toEqualTypeOf<number>());

test('#03 => dynamic keeps a number literal', () =>
  expectTypeOf(fn.dynamic(1)).toEqualTypeOf<1>());

test('#04 => dynamic keeps a wide number', () =>
  expectTypeOf(fn.dynamic(1 as number)).toEqualTypeOf<number>());
