import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.common;

describe('#01 => callable', () => {
  test('#01 => main yields unknown', () =>
    expectTypeOf(castings('a')).toEqualTypeOf<unknown>());

  test('#02 => forceCast yields unknown', () =>
    expectTypeOf(castings.forceCast(0)).toEqualTypeOf<unknown>());

  test('#03 => dynamic widens to number', () =>
    expectTypeOf(castings.dynamic(1)).toEqualTypeOf<number>());
});

describe('#02 => object casts', () => {
  test('#01 => partial makes properties optional', () =>
    expectTypeOf(castings.partial({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => partial.deep is recursive', () =>
    expectTypeOf(castings.partial.deep({ a: { b: 1 } })).toEqualTypeOf<{
      a?: { b?: number };
    }>());

  test('#03 => readonly adds readonly', () =>
    expectTypeOf(castings.readonly({ a: 1 })).toEqualTypeOf<{
      readonly a: number;
    }>());

  test('#04 => required removes undefined', () =>
    expectTypeOf(
      castings.required(1 as number | undefined),
    ).toEqualTypeOf<number>());

  test('#05 => required.deep removes optional', () =>
    expectTypeOf(castings.required.deep({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#06 => clone keeps the type', () =>
    expectTypeOf(castings.clone({ a: 1 })).toEqualTypeOf<{ a: number }>());
});

describe('#03 => value casts', () => {
  test('#01 => const keeps a literal', () =>
    expectTypeOf(castings.const('a')).toEqualTypeOf<'a'>());

  test('#02 => identity keeps the input type', () =>
    expectTypeOf(castings.identity('a')).toEqualTypeOf<string>());

  test('#03 => unknown is untyped', () =>
    expectTypeOf(castings.unknown('a')).toEqualTypeOf<unknown>());

  test('#04 => neverify keeps a number', () =>
    expectTypeOf(castings.neverify(1)).toEqualTypeOf<number>());

  test('#05 => any is any', () =>
    expectTypeOf(castings.any('a')).toEqualTypeOf<any>());

  test('#06 => undefiny widens with undefined', () =>
    expectTypeOf(castings.undefiny(1)).toEqualTypeOf<number | undefined>());
});

describe('#04 => built-in casts', () => {
  test('#01 => date yields Date', () =>
    expectTypeOf(castings.date(new Date())).toEqualTypeOf<Date>());

  test('#02 => date.is narrows to DateConstructor', () =>
    expectTypeOf(castings.date.is).toEqualTypeOf<
      (value?: unknown) => value is DateConstructor
    >());

  test('#03 => symbol yields symbol', () =>
    expectTypeOf(castings.symbol(Symbol('a'))).toEqualTypeOf<symbol>());

  test('#04 => symbol.is narrows to symbol', () =>
    expectTypeOf(castings.symbol.is).toEqualTypeOf<
      (value?: unknown) => value is symbol
    >());

  test('#05 => primitive yields Primitive', () =>
    expectTypeOf(castings.primitive(1)).toEqualTypeOf<
      string | number | boolean | undefined | null
    >());

  test('#06 => primitive.is narrows to Primitive', () =>
    expectTypeOf(castings.primitive.is).toEqualTypeOf<
      (value?: unknown) => value is string | number | boolean | undefined | null
    >());
});

describe('#05 => guards', () => {
  test('#01 => is.defined narrows', () =>
    expectTypeOf(castings.is.defined).toEqualTypeOf<
      <T>(value?: T) => value is NonNullable<T>
    >());

  test('#02 => is.null narrows to null', () =>
    expectTypeOf(castings.is.null).toEqualTypeOf<
      (value: unknown) => value is null
    >());

  test('#03 => null.is is a null guard', () =>
    expectTypeOf(castings.null.is).toEqualTypeOf<
      (value?: unknown) => value is null
    >());

  test('#04 => never.forceCast yields never', () =>
    expectTypeOf(castings.never.forceCast(0)).toEqualTypeOf<never>());
});

describe('#06 => defaulted', () => {
  test('#01 => main yields NonN of the value', () =>
    expectTypeOf(castings.defaulted('a' as string, 'b')).toEqualTypeOf<string>());

  test('#02 => typings yields the fallback type', () =>
    expectTypeOf(
      castings.defaulted.typings(undefined as string | undefined, 'x'),
    ).toEqualTypeOf<'x'>());

  test('#03 => runtime yields NonN of the value', () =>
    expectTypeOf(
      castings.defaulted.runtime(undefined as string | undefined, 'x'),
    ).toEqualTypeOf<any>());
});
