import { PRIMITIVES } from '#core/globals/constants';

test('#01 => PRIMITIVES is a readonly tuple of literals', () =>
  expectTypeOf(PRIMITIVES).toEqualTypeOf<
    readonly ['string', 'number', 'boolean', 'bigint', 'symbol', 'undefined', 'null']
  >());

test('#02 => its element type is the primitive name union', () =>
  expectTypeOf<(typeof PRIMITIVES)[number]>().toEqualTypeOf<
    'string' | 'number' | 'boolean' | 'bigint' | 'symbol' | 'undefined' | 'null'
  >());

test('#03 => the first element is the string literal', () =>
  expectTypeOf(PRIMITIVES[0]).toEqualTypeOf<'string'>());

test('#04 => the last element is the null literal', () =>
  expectTypeOf(PRIMITIVES[6]).toEqualTypeOf<'null'>());

test('#05 => length is the literal seven', () =>
  expectTypeOf(PRIMITIVES.length).toEqualTypeOf<7>());
