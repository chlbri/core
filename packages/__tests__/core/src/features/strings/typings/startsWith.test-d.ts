import * as _typings from '@bemedev/core/lib/globals/typings';

const startsWith = _typings.strings.startsWith;

test('#01 => returns true on a match', () =>
  expectTypeOf(startsWith('abc', 'ab')).toEqualTypeOf<true>());

test('#02 => returns false without a match', () =>
  expectTypeOf(startsWith('abc', 'x')).toEqualTypeOf<false>());

test('#03 => returns true for an empty prefix', () =>
  expectTypeOf(startsWith('abc', '')).toEqualTypeOf<true>());
