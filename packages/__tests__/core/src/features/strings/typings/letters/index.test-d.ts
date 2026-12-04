import type { Letters } from '@bemedev/core/lib/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const index = _typings.strings.letters;

test('#01 => main returns Letters', () =>
  expectTypeOf(index('a')).toEqualTypeOf<Letters>());

test('#02 => type is Letters', () =>
  expectTypeOf(index.type).toEqualTypeOf<Letters>());

test('#03 => is returns false', () =>
  expectTypeOf(index.is('a')).toEqualTypeOf<false>());
