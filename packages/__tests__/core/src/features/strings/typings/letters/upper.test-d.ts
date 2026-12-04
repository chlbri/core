import type { UpperLetters } from '#core/features/strings/types';
import upper from '#core/features/strings/typings/letters/upper';

test('#01 => main returns UpperLetters', () =>
  expectTypeOf(upper('A')).toEqualTypeOf<UpperLetters>());

test('#02 => type is UpperLetters', () =>
  expectTypeOf(upper.type).toEqualTypeOf<UpperLetters>());

test('#03 => is returns false', () =>
  expectTypeOf(upper.is('A')).toEqualTypeOf<false>());
