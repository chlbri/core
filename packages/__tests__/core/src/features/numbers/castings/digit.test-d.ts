import type { Digit } from '@bemedev/core/lib/features/numbers/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.digit;

test('#01 => builder returns a cast', () =>
  expectTypeOf(fn()).toEqualTypeOf<
    ((arg: Digit) => Digit) & {
      readonly is: (value?: unknown) => value is Digit;
    } & {
      readonly forceCast: (arg: unknown) => Digit;
      readonly dynamic: <U extends Digit>(arg: U) => U;
    }
  >());

test('#02 => main call returns a Digit', () =>
  expectTypeOf(fn()(5)).toEqualTypeOf<Digit>());

test('#03 => is returns a boolean', () =>
  expectTypeOf(fn().is(5)).toEqualTypeOf<boolean>());
