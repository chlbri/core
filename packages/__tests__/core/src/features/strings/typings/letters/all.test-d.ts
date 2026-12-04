import type {
  Letters,
  LowerLetters,
  UpperLetters,
} from '#core/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const letters = _typings.strings.letters;

test('#01 => main returns Letters', () =>
  expectTypeOf(letters('a')).toEqualTypeOf<Letters>());

test('#02 => type is Letters', () =>
  expectTypeOf(letters.type).toEqualTypeOf<Letters>());

test('#03 => lower returns lowercase letters', () =>
  expectTypeOf(letters.lower('a')).toEqualTypeOf<LowerLetters>());

test('#04 => upper returns uppercase letters', () =>
  expectTypeOf(letters.upper('A')).toEqualTypeOf<UpperLetters>());

test('#05 => lower.type is LowerLetters', () =>
  expectTypeOf(letters.lower.type).toEqualTypeOf<LowerLetters>());

test('#06 => upper.type is UpperLetters', () =>
  expectTypeOf(letters.upper.type).toEqualTypeOf<UpperLetters>());

test('#07 => is returns false', () =>
  expectTypeOf(letters.is('a')).toEqualTypeOf<false>());
