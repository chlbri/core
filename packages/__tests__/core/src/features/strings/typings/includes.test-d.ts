import * as _typings from '@bemedev/core/lib/globals/typings';

const includes = _typings.strings.includes;

test('#01 => returns true on a match', () =>
  expectTypeOf(includes('abc', 'b')).toEqualTypeOf<true>());

test('#02 => returns false without a match', () =>
  expectTypeOf(includes('abc', 'x')).toEqualTypeOf<false>());

test('#03 => returns true when any segment matches', () =>
  expectTypeOf(includes('hello', 'ell', 'x')).toEqualTypeOf<true>());
