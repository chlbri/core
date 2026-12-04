import byType from '#core/features/functions/typings/checker/byType/all';
import type { Checker2 } from '#types';

test('#01 => returns a typed checker', () =>
  expectTypeOf(byType<number>()).toEqualTypeOf<Checker2<number>>());

test('#02 => cast returns a typed checker', () =>
  expectTypeOf(byType.cast<string>()).toEqualTypeOf<Checker2<string>>());
