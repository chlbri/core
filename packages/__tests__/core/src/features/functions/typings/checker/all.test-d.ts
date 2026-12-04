import type { Checker } from '#core/features/functions/types';
import checker from '#core/features/functions/typings/checker/all';
import type { Checker2 } from '#types';

test('#01 => call returns Checker', () =>
  expectTypeOf(checker()).toEqualTypeOf<Checker>());

test('#02 => forceCast returns Checker', () =>
  expectTypeOf(checker.forceCast()).toEqualTypeOf<Checker>());

test('#03 => byType returns a typed checker', () =>
  expectTypeOf(checker.byType<number>()).toEqualTypeOf<Checker2<number>>());

test('#04 => byType.cast returns a typed checker', () =>
  expectTypeOf(checker.byType.cast<string>()).toEqualTypeOf<Checker2<string>>());

test('#05 => type is Checker', () =>
  expectTypeOf(checker.type).toEqualTypeOf<Checker>());
