import { castings, typings } from '#core/features/numbers';
import type { Digit, ToString } from '#core/features/numbers/types';

test('#01 => castings main call returns a number', () =>
  expectTypeOf(castings(1)).toEqualTypeOf<number>());

test('#02 => typings main call returns a number', () =>
  expectTypeOf(typings(1)).toEqualTypeOf<number>());

test('#03 => Digit is exported through the index', () =>
  expectTypeOf<Digit>().toEqualTypeOf<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9>());

test('#04 => ToString is exported through the index', () =>
  expectTypeOf<ToString<1>>().toEqualTypeOf<'1'>());

test('#05 => percent is available through the index', () =>
  expectTypeOf((10).percent).toEqualTypeOf<number>());

test('#06 => percentS is available through the index', () =>
  expectTypeOf((10).percentS).toEqualTypeOf<string>());
