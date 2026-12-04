import * as _castings from '@bemedev/core/lib/globals/castings';

const toUpperCase = _castings.strings.toUpperCase;

test('#01 => uppercases a literal', () =>
  expectTypeOf(toUpperCase('abc')).toEqualTypeOf<'ABC'>());

test('#02 => uppercases mixed case', () =>
  expectTypeOf(toUpperCase('aBc')).toEqualTypeOf<'ABC'>());

test('#03 => keeps uppercase unchanged', () =>
  expectTypeOf(toUpperCase('ABC')).toEqualTypeOf<'ABC'>());
