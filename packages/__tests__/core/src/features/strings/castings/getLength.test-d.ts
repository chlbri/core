import * as _castings from '@bemedev/core/lib/globals/castings';

const getLength = _castings.strings.length;

test('#01 => returns a number', () =>
  expectTypeOf(getLength('abc')).toEqualTypeOf<number>());

test('#02 => returns a number for an empty string', () =>
  expectTypeOf(getLength('')).toEqualTypeOf<number>());

test('#03 => returns a number for spaces', () =>
  expectTypeOf(getLength('a b')).toEqualTypeOf<number>());
