import * as _castings from '@bemedev/core/lib/globals/castings';

const splitBy = _castings.strings.splitBy;

test('#01 => splits on the default dot', () =>
  expectTypeOf(splitBy('a.b.c')).toEqualTypeOf<['a', 'b', 'c']>());

test('#02 => splits on a custom separator', () =>
  expectTypeOf(splitBy('a-b', '-')).toEqualTypeOf<['a', 'b']>());

test('#03 => returns the empty tuple for empty input', () =>
  expectTypeOf(splitBy('')).toEqualTypeOf<[]>());

test('#04 => keeps a string without separator', () =>
  expectTypeOf(splitBy('abc')).toEqualTypeOf<['abc']>());
