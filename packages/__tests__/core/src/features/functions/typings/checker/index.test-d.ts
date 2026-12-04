import type { Checker } from '@bemedev/core/lib/features/functions/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const checker = _typings.functions.checker;

test('#01 => call returns Checker', () =>
  expectTypeOf(checker()).toEqualTypeOf<Checker>());

test('#02 => forceCast returns Checker', () =>
  expectTypeOf(checker.forceCast()).toEqualTypeOf<Checker>());

test('#03 => dynamic returns the subtype', () => {
  const check = (v: unknown): v is number => typeof v === 'number';
  expectTypeOf(checker.dynamic(check)).toEqualTypeOf<(v: unknown) => v is number>();
});

test('#04 => is true for Checker', () =>
  expectTypeOf(checker.is<Checker>()).toEqualTypeOf<true>());

test('#05 => is false otherwise', () =>
  expectTypeOf(checker.is<number>()).toEqualTypeOf<false>());

test('#06 => type is Checker', () =>
  expectTypeOf(checker.type).toEqualTypeOf<Checker>());
