import type { Digit } from '@bemedev/core/lib/features/numbers/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.digit;

test('#01 => main call returns a Digit', () =>
  expectTypeOf(fn(5)).toEqualTypeOf<Digit>());

test('#02 => is is false for a number', () =>
  expectTypeOf(fn.is(5)).toEqualTypeOf<false>());

test('#03 => is is false for ten', () =>
  expectTypeOf(fn.is(10)).toEqualTypeOf<false>());
