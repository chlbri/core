import * as _castings from '@bemedev/core/lib/globals/castings';

const add = _castings.strings.add;

test('#01 => wraps between prefix and suffix', () =>
  expectTypeOf(add('abc', '[', ']')).toEqualTypeOf<'[abc]'>());

test('#02 => returns never by default', () =>
  expectTypeOf(add('abc')).toEqualTypeOf<never>());

test('#03 => prepends only yields never', () =>
  expectTypeOf(add('abc', '[')).toEqualTypeOf<never>());

test('#04 => appends only', () =>
  expectTypeOf(add('abc', '', ']')).toEqualTypeOf<'abc]'>());
