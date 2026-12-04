import type { UpperLetters } from '@bemedev/core/lib/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const upper = _typings.strings.letters.upper;

test('#01 => main returns UpperLetters', () =>
  expectTypeOf(upper('A')).toEqualTypeOf<UpperLetters>());

test('#02 => type is UpperLetters', () =>
  expectTypeOf(upper.type).toEqualTypeOf<UpperLetters>());

test('#03 => is returns false', () =>
  expectTypeOf(upper.is('A')).toEqualTypeOf<false>());
