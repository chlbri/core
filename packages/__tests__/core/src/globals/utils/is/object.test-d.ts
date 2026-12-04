import { isPlainObject } from '#utils/is/object';

describe('#01 => isPlainObject types', () => {
  const guard = isPlainObject;

  test('#01 => returns an object guard', () =>
    expectTypeOf(guard).toEqualTypeOf<(value?: any) => value is object>());

  test('#02 => narrows an unknown value', () => {
    const value: unknown = {};
    if (guard(value)) expectTypeOf(value).toEqualTypeOf<object>();
  });

  test('#03 => accepts any value', () => expectTypeOf(guard).toBeCallableWith(1));

  test('#04 => is callable without an argument', () =>
    expectTypeOf(guard).toBeCallableWith());
});
