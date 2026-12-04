import type { Fn } from '#core/features/functions/types';
import forceCast from '#core/features/functions/typings/forceCast';

test('#01 => returns Fn', () =>
  expectTypeOf(forceCast<[number], string>()).toEqualTypeOf<Fn<[number], string>>());

test('#02 => accepts a value', () =>
  expectTypeOf(forceCast<[number], string>(5)).toEqualTypeOf<
    Fn<[number], string>
  >());
