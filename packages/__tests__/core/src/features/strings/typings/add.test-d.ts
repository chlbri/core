import add from '#core/features/strings/typings/add';

test('#01 => wraps between prefix and suffix', () =>
  expectTypeOf(add('abc', '[', ']')).toEqualTypeOf<'[abc]'>());

test('#02 => returns never without wrapping', () =>
  expectTypeOf(add('abc')).toEqualTypeOf<never>());

test('#03 => prepends only yields never', () =>
  expectTypeOf(add('abc', '[')).toEqualTypeOf<never>());

test('#04 => appends only', () =>
  expectTypeOf(add('abc', '', ']')).toEqualTypeOf<'abc]'>());
