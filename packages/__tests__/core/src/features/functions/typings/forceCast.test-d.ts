import type { Fn } from '@bemedev/core/lib/features/functions/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const forceCast = _typings.functions.forceCast;

test('#01 => returns Fn', () =>
  expectTypeOf(forceCast<[number], string>()).toEqualTypeOf<Fn<[number], string>>());

test('#02 => accepts a value', () =>
  expectTypeOf(forceCast<[number], string>(5)).toEqualTypeOf<
    Fn<[number], string>
  >());
