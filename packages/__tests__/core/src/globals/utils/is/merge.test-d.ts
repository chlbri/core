import { mergeIs } from '#utils/is/merge';

describe('#01 => mergeIs types', () => {
  const guard = mergeIs(1, 2);

  test('#01 => returns a numeric literal guard', () =>
    expectTypeOf(guard).toEqualTypeOf<(value?: unknown) => value is 1 | 2>());

  test('#02 => narrows a number union', () => {
    const value: number | string = 1;
    if (guard(value)) expectTypeOf(value).toEqualTypeOf<1 | 2>();
  });
});

describe('#02 => mergeIs string types', () => {
  const guard = mergeIs('a', 'b');

  test('#01 => returns a string literal guard', () =>
    expectTypeOf(guard).toEqualTypeOf<(value?: unknown) => value is 'a' | 'b'>());

  test('#02 => narrows a string union', () => {
    const value: string | number = 'a';
    if (guard(value)) expectTypeOf(value).toEqualTypeOf<'a' | 'b'>();
  });
});

describe('#03 => mergeIs.type types', () => {
  const guard = mergeIs.type('string', 'number');

  test('#01 => returns a typeof union guard', () =>
    expectTypeOf(guard).toEqualTypeOf<
      (value?: unknown) => value is 'string' | 'number'
    >());

  test('#02 => narrows a typeof union', () => {
    const value: unknown = 'a';
    if (guard(value)) expectTypeOf(value).toEqualTypeOf<'string' | 'number'>();
  });

  test('#03 => keeps the undefined check', () =>
    expectTypeOf(mergeIs.type('undefined')()).toEqualTypeOf<boolean>());
});

describe('#04 => mergeIs empty types', () => {
  const guard = mergeIs();

  test('#01 => returns a never guard', () =>
    expectTypeOf(guard).toEqualTypeOf<(value?: unknown) => value is never>());

  test('#02 => is callable with a value', () =>
    expectTypeOf(guard).toBeCallableWith(1));
});
