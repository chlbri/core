import type { Email } from '@bemedev/core/lib/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const email = _typings.strings.email;

test('#01 => main returns the Email shape', () =>
  expectTypeOf(email('a@b.c')).toEqualTypeOf<Email>());

test('#02 => type is the Email shape', () =>
  expectTypeOf(email.type).toEqualTypeOf<Email>());

test('#03 => is returns false', () =>
  expectTypeOf(email.is('a@b.c')).toEqualTypeOf<false>());

test('#04 => forceCast yields the Email shape', () =>
  expectTypeOf(email.forceCast('a@b.c')).toEqualTypeOf<Email>());
