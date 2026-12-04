import type { Keys, Primitive } from '@bemedev/core/lib/features/common/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.common;

describe('#01 => callable', () => {
  test('#01 => main yields unknown', () =>
    expectTypeOf(typings('a')).toEqualTypeOf<unknown>());

  test('#02 => forceCast yields unknown', () =>
    expectTypeOf(typings.forceCast(0)).toEqualTypeOf<unknown>());

  test('#03 => dynamic widens to number', () =>
    expectTypeOf(typings.dynamic(1)).toEqualTypeOf<number>());

  test('#04 => is accepts anything', () =>
    expectTypeOf(typings.is('a')).toEqualTypeOf<true>());

  test('#05 => type is unknown', () =>
    expectTypeOf(typings.type).toEqualTypeOf<unknown>());
});

describe('#02 => modifiers', () => {
  test('#01 => partial makes properties optional', () =>
    expectTypeOf(typings.partial({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => partial.deep is recursive', () =>
    expectTypeOf(typings.partial.deep({ a: { b: 1 } })).toEqualTypeOf<{
      a?: { b?: number };
    }>());

  test('#03 => required makes properties required', () =>
    expectTypeOf(typings.required({} as { a?: number })).toEqualTypeOf<{
      a: number;
    }>());

  test('#04 => required.deep is recursive', () =>
    expectTypeOf(
      typings.required.deep({ a: 1 as number | undefined }),
    ).toEqualTypeOf<{ a: number | undefined }>());

  test('#05 => readonly adds readonly', () =>
    expectTypeOf(typings.readonly({ a: 1 })).toEqualTypeOf<{
      readonly a: number;
    }>());

  test('#06 => readonly.deep is recursive', () =>
    expectTypeOf(typings.readonly.deep({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());
});

describe('#03 => value capture', () => {
  test('#01 => const keeps a literal', () =>
    expectTypeOf(typings.const('a')).toEqualTypeOf<'a'>());

  test('#02 => identity keeps the input type', () =>
    expectTypeOf(typings.identity('a')).toEqualTypeOf<string>());

  test('#03 => unknown is untyped', () =>
    expectTypeOf(typings.unknown('a')).toEqualTypeOf<unknown>());

  test('#04 => any is any', () =>
    expectTypeOf(typings.any('a')).toEqualTypeOf<any>());

  test('#05 => never is never', () =>
    expectTypeOf(typings.never()).toEqualTypeOf<never>());

  test('#06 => neverify yields a boolean literal', () =>
    expectTypeOf(typings.neverify('a')).toEqualTypeOf<false>());

  test('#07 => undefiny widens with undefined', () =>
    expectTypeOf(typings.undefiny(1)).toEqualTypeOf<number | undefined>());
});

describe('#04 => built-in types', () => {
  test('#01 => symbol yields symbol', () =>
    expectTypeOf(typings.symbol(Symbol('a'))).toEqualTypeOf<symbol>());

  test('#02 => date yields Date', () =>
    expectTypeOf(typings.date(new Date())).toEqualTypeOf<Date>());

  test('#03 => null type is null', () =>
    expectTypeOf(typings.null.type).toEqualTypeOf<null>());

  test('#04 => undefined type is undefined', () =>
    expectTypeOf(typings.undefined.type).toEqualTypeOf<undefined>());

  test('#05 => keys type is Keys', () =>
    expectTypeOf(typings.keys.type).toEqualTypeOf<Keys>());

  test('#06 => primitive yields Primitive', () =>
    expectTypeOf(typings.primitive('a')).toEqualTypeOf<Primitive>());

  test('#07 => primitive is rejects an object', () =>
    expectTypeOf(typings.primitive.is({})).toEqualTypeOf<false>());
});

describe('#05 => type filters', () => {
  test('#01 => extract keeps a matched type', () =>
    expectTypeOf(
      typings.extract('a' as string | number, 'a'),
    ).toEqualTypeOf<string>());

  test('#02 => extract.const keeps a literal', () =>
    expectTypeOf(typings.extract.const('a' as 'a' | 'b', 'a')).toEqualTypeOf<'a'>());

  test('#03 => exclude removes a matched type', () =>
    expectTypeOf(
      typings.exclude('a' as string | number, 'a'),
    ).toEqualTypeOf<number>());

  test('#04 => exclude.const removes a literal', () =>
    expectTypeOf(typings.exclude.const('a' as 'a' | 'b', 'a')).toEqualTypeOf<'b'>());

  test('#05 => union unions the values', () =>
    expectTypeOf(typings.union('a', 'b')).toEqualTypeOf<'a' | 'b'>());
});

describe('#06 => defaulted', () => {
  test('#01 => plain base keeps its type', () =>
    expectTypeOf(typings.defaulted('a' as string, 'b')).toEqualTypeOf<string>());

  test('#02 => nullable base yields the fallback type', () =>
    expectTypeOf(
      typings.defaulted(undefined as string | undefined, 'x'),
    ).toEqualTypeOf<string>());

  test('#03 => explicit generics yield the fallback', () =>
    expectTypeOf(
      typings.defaulted<string | undefined, 'x'>(undefined, 'x'),
    ).toEqualTypeOf<'x'>());
});
