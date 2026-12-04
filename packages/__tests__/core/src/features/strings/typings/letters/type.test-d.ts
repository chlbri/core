import type { Letters } from '@bemedev/core/lib/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const lettersType = _typings.strings.letters.type;

test('#01 => type constant is Letters', () =>
  expectTypeOf(lettersType).toEqualTypeOf<Letters>());
