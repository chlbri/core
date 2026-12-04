import * as _typings from '@bemedev/core/lib/globals/typings';

const toUpperCase = _typings.strings.toUpperCase;

test('#01 => uppercases a literal', () =>
  expectTypeOf(toUpperCase('abc')).toEqualTypeOf<'ABC'>());

test('#02 => uppercases mixed case', () =>
  expectTypeOf(toUpperCase('aBc')).toEqualTypeOf<'ABC'>());

test('#03 => keeps uppercase unchanged', () =>
  expectTypeOf(toUpperCase('ABC')).toEqualTypeOf<'ABC'>());
