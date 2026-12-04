import * as _typings from '@bemedev/core/lib/globals/typings';

const join = _typings.strings.join;

test('#01 => joins with a separator', () =>
  expectTypeOf(join('-', 'a', 'b')).toEqualTypeOf<'a-b'>());

test('#02 => joins with a space', () =>
  expectTypeOf(join(' ', 'a', 'b')).toEqualTypeOf<'a b'>());

test('#03 => returns an empty string without values', () =>
  expectTypeOf(join()).toEqualTypeOf<''>());

test('#04 => joins with an empty separator', () =>
  expectTypeOf(join('', 'a', 'b')).toEqualTypeOf<'ab'>());
