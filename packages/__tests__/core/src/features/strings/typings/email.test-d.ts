import type { Email } from '#core/features/strings/types';
import email from '#core/features/strings/typings/email';

test('#01 => main returns the Email shape', () =>
  expectTypeOf(email('a@b.c')).toEqualTypeOf<Email>());

test('#02 => type is the Email shape', () =>
  expectTypeOf(email.type).toEqualTypeOf<Email>());

test('#03 => is returns false', () =>
  expectTypeOf(email.is('a@b.c')).toEqualTypeOf<false>());

test('#04 => forceCast yields the Email shape', () =>
  expectTypeOf(email.forceCast('a@b.c')).toEqualTypeOf<Email>());
