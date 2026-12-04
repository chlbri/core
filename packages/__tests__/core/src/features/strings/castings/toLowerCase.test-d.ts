import toLowerCase from '#core/features/strings/castings/toLowerCase';

test('#01 => lowercases a literal', () =>
  expectTypeOf(toLowerCase('ABC')).toEqualTypeOf<'abc'>());

test('#02 => lowercases mixed case', () =>
  expectTypeOf(toLowerCase('AbC')).toEqualTypeOf<'abc'>());

test('#03 => keeps lowercase unchanged', () =>
  expectTypeOf(toLowerCase('abc')).toEqualTypeOf<'abc'>());
