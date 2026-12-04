import type { Checker2 } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const cast = _typings.functions.checker.byType.cast;

test('#01 => returns a typed checker', () =>
  expectTypeOf(cast<number>()).toEqualTypeOf<Checker2<number>>());

test('#02 => accepts a checker', () => {
  const check = (v: unknown): v is number => typeof v === 'number';
  expectTypeOf(cast<number>(check)).toEqualTypeOf<Checker2<number>>();
});
