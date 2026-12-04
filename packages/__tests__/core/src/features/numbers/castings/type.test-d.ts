import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.type;

test('#01 => references NumberConstructor', () =>
  expectTypeOf(fn).toEqualTypeOf<NumberConstructor>());

test('#02 => returns a number', () =>
  expectTypeOf(fn('42')).toEqualTypeOf<number>());
