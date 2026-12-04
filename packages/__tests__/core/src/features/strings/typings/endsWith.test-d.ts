import * as _typings from '@bemedev/core/lib/globals/typings';

const endsWith = _typings.strings.endsWith;

test('#01 => returns true on a match', () =>
  expectTypeOf(endsWith('abc', 'bc')).toEqualTypeOf<true>());

test('#02 => returns false without a match', () =>
  expectTypeOf(endsWith('abc', 'x')).toEqualTypeOf<false>());

test('#03 => returns true for an empty suffix', () =>
  expectTypeOf(endsWith('abc', '')).toEqualTypeOf<true>());
