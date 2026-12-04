import type { Letters } from '#core/features/strings/types';
import lettersType from '#core/features/strings/typings/letters/type';

test('#01 => type constant is Letters', () =>
  expectTypeOf(lettersType).toEqualTypeOf<Letters>());
