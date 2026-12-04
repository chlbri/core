import fn from '#core/features/numbers/castings/digit';
import type { Digit } from '#core/features/numbers/types';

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
