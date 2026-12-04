import * as _typings from '@bemedev/core/lib/globals/typings';

const contains = _typings.strings.contains;

test('#01 => returns true on a match', () =>
  expectTypeOf(contains('abc', 'b')).toEqualTypeOf<true>());

test('#02 => returns false without a match', () =>
  expectTypeOf(contains('abc', 'x')).toEqualTypeOf<false>());

test('#03 => returns true when any segment matches', () =>
  expectTypeOf(contains('hello', 'x', 'ell')).toEqualTypeOf<true>());

test('#04 => returns false without segments', () =>
  expectTypeOf(contains('abc')).toEqualTypeOf<false>());
