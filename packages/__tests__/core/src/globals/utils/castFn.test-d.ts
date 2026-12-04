import { castFn } from '#utils/castFn';

describe('#01 => cast function types', () => {
  const cast = castFn<number>()();

  test('#01 => keeps the cast argument type', () =>
    expectTypeOf(cast(1)).toEqualTypeOf<number>());

  test('#02 => forceCast returns the target type', () =>
    expectTypeOf(cast.forceCast('a')).toEqualTypeOf<number>());

  test('#03 => dynamic keeps the subtype', () =>
    expectTypeOf(cast.dynamic(1)).toEqualTypeOf<1>());

  test('#04 => forceCast accepts any value', () =>
    expectTypeOf(cast.forceCast).toBeCallableWith({}));
});

describe('#02 => extension types', () => {
  const cast = castFn<number>()({
    double: (value: number) => value * 2,
    label: 'x',
  });

  test('#01 => keeps the literal label type', () =>
    expectTypeOf(cast.label).toEqualTypeOf<'x'>());

  test('#02 => keeps the extension return type', () =>
    expectTypeOf(cast.double(2)).toEqualTypeOf<number>());

  test('#03 => keeps the cast return type', () =>
    expectTypeOf(cast(1)).toEqualTypeOf<number>());

  test('#04 => keeps forceCast', () =>
    expectTypeOf(cast.forceCast('a')).toEqualTypeOf<number>());
});

describe('#03 => withValues types', () => {
  const cast = castFn.withValues(1, 2)();

  test('#01 => widens the argument to number', () =>
    expectTypeOf(cast(1)).toEqualTypeOf<number>());

  test('#02 => exposes a boolean guard', () =>
    expectTypeOf(cast.is(1)).toEqualTypeOf<boolean>());

  test('#03 => keeps forceCast', () =>
    expectTypeOf(cast.forceCast('a')).toEqualTypeOf<number>());

  test('#04 => keeps dynamic', () =>
    expectTypeOf(cast.dynamic(1)).toEqualTypeOf<1>());
});

describe('#04 => withValues builder types', () => {
  const build = castFn.withValues('a', 'b');

  test('#01 => is callable', () => expectTypeOf(build).toBeCallableWith());

  test('#02 => widens to string', () =>
    expectTypeOf(build()('a')).toEqualTypeOf<string>());

  test('#03 => accepts extensions', () =>
    expectTypeOf(build({ label: 'x' })('a')).toEqualTypeOf<string>());
});
