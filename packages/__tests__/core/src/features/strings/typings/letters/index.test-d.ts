import type { Letters } from '#core/features/strings/types';
import index from '#core/features/strings/typings/letters/index';

test('#01 => main returns Letters', () =>
  expectTypeOf(index('a')).toEqualTypeOf<Letters>());

test('#02 => type is Letters', () =>
  expectTypeOf(index.type).toEqualTypeOf<Letters>());

test('#03 => is returns false', () =>
  expectTypeOf(index.is('a')).toEqualTypeOf<false>());
