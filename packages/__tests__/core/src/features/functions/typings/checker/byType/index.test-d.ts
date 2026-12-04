import type { Checker2 } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const byType = _typings.functions.checker.byType;

test('#01 => returns a typed checker', () =>
  expectTypeOf(byType<number>()).toEqualTypeOf<Checker2<number>>());

test('#02 => accepts a checker', () => {
  const check = (v: unknown): v is number => typeof v === 'number';
  expectTypeOf(byType(check)).toEqualTypeOf<Checker2<number>>();
});
