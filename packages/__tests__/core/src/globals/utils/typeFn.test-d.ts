import { typeFn } from '#utils/typeFn';

describe('#01 => typing function types', () => {
  const fn = typeFn<number>()();

  test('#01 => returns the target type', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<number>());

  test('#02 => returns the target type without an argument', () =>
    expectTypeOf(fn()).toEqualTypeOf<number>());

  test('#03 => forceCast returns the target type', () =>
    expectTypeOf(fn.forceCast('a')).toEqualTypeOf<number>());

  test('#04 => dynamic keeps the subtype', () =>
    expectTypeOf(fn.dynamic(1)).toEqualTypeOf<1>());

  test('#05 => is is true for a matching type', () =>
    expectTypeOf(fn.is(1)).toEqualTypeOf<true>());

  test('#06 => is is false for another type', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<false>());

  test('#07 => type is the target type', () =>
    expectTypeOf(fn.type).toEqualTypeOf<number>());
});

describe('#02 => extensions types', () => {
  const fn = typeFn<number>()({ label: 'x', double: (value: number) => value * 2 });

  test('#01 => widens the label type', () =>
    expectTypeOf(fn.label).toEqualTypeOf<string>());

  test('#02 => keeps the extension return type', () =>
    expectTypeOf(fn.double(2)).toEqualTypeOf<number>());

  test('#03 => keeps the target return type', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<number>());
});

describe('#03 => default types', () => {
  const fn = typeFn()();

  test('#01 => defaults the target to any', () =>
    expectTypeOf(fn.type).toEqualTypeOf<any>());

  test('#02 => forceCast returns any', () =>
    expectTypeOf(fn.forceCast('a')).toEqualTypeOf<any>());
});

describe('#04 => object types', () => {
  const fn = typeFn<{ a: number }>()();

  test('#01 => keeps the object type', () =>
    expectTypeOf(fn.type).toEqualTypeOf<{ a: number }>());

  test('#02 => keeps the object call type', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a: number }>());
});
