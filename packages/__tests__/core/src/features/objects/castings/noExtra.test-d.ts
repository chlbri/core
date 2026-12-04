import * as _castings from '@bemedev/core/lib/globals/castings';

const noExtra = _castings.objects.noExtra;

describe('#01 => castings noExtra', () => {
  const log1 = noExtra({ a: 1, b: 2 });

  test('#01 => returns a validating function', () =>
    expectTypeOf(log1).branded.toEqualTypeOf<
      <T extends { a: number; b: number }>(value: T) => T
    >());

  test('#02 => keeps the injected schema shape', () =>
    expectTypeOf(log1).branded.toEqualTypeOf<
      (value: { a: number; b: number }) => { a: number; b: number }
    >());

  const log2 = noExtra<{ a?: number; b?: number }>();

  test('#03 => accepts a partial schema', () =>
    expectTypeOf(log2).toMatchTypeOf<
      <T extends { a?: number; b?: number }>(value: T) => T
    >());

  test('#04 => keeps the partial schema shape', () =>
    expectTypeOf(log2).toMatchTypeOf<
      (value: { a?: number; b?: number }) => { a?: number; b?: number }
    >());
});
