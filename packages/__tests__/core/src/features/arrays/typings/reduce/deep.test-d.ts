import deep from '#core/features/arrays/typings/reduce/deep';

describe('#01 => typings reduce deep', () => {
  test('#01 => unwraps three nested arrays', () =>
    expectTypeOf(deep([[[1]]])).toEqualTypeOf<number>());

  test('#02 => unwraps one array', () =>
    expectTypeOf(deep(['a'])).toEqualTypeOf<string>());

  test('#03 => keeps a non-array type', () =>
    expectTypeOf(deep(true)).toEqualTypeOf<boolean>());
});
