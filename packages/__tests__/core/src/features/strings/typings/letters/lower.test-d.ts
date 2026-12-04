import type { LowerLetters } from '@bemedev/core/lib/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const lower = _typings.strings.letters.lower;

test('#01 => main returns LowerLetters', () =>
  expectTypeOf(lower('a')).toEqualTypeOf<LowerLetters>());

test('#02 => type is LowerLetters', () =>
  expectTypeOf(lower.type).toEqualTypeOf<LowerLetters>());

test('#03 => is returns false', () =>
  expectTypeOf(lower.is('a')).toEqualTypeOf<false>());
