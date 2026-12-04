import * as _castings from '@bemedev/core/lib/globals/castings';

const join = _castings.strings.join;

test('#01 => joins with a separator', () =>
  expectTypeOf(join('-', 'a', 'b', 'c')).toEqualTypeOf<'a-b-c'>());

test('#02 => joins with a space', () =>
  expectTypeOf(join(' ', 'a', 'b')).toEqualTypeOf<'a b'>());

test('#03 => returns an empty string without values', () =>
  expectTypeOf(join()).toEqualTypeOf<''>());

test('#04 => joins with an empty separator', () =>
  expectTypeOf(join('', 'a', 'b')).toEqualTypeOf<'ab'>());

test('#05 => joins numeric literals', () =>
  expectTypeOf(join(',', '1', '2', '3')).toEqualTypeOf<'1,2,3'>());
