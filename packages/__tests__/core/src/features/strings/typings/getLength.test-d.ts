import * as _typings from '@bemedev/core/lib/globals/typings';

const getLength = _typings.strings.getLength;

test('#01 => returns a number', () =>
  expectTypeOf(getLength('abc')).toEqualTypeOf<number>());

test('#02 => returns a number for an empty string', () =>
  expectTypeOf(getLength('')).toEqualTypeOf<number>());

test('#03 => returns a number for spaces', () =>
  expectTypeOf(getLength('a b')).toEqualTypeOf<number>());
