import type { Checker } from '@bemedev/core/lib/features/functions/types';
import type { Checker2 } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const checker = _typings.functions.checker;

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
