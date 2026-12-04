import type { LowerLetters } from '#core/features/strings/types';
import lower from '#core/features/strings/typings/letters/lower';

test('#01 => main returns LowerLetters', () =>
  expectTypeOf(lower('a')).toEqualTypeOf<LowerLetters>());

test('#02 => type is LowerLetters', () =>
  expectTypeOf(lower.type).toEqualTypeOf<LowerLetters>());

test('#03 => is returns false', () =>
  expectTypeOf(lower.is('a')).toEqualTypeOf<false>());
