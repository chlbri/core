import { identity } from '#utils/identity';

test('#01 => returns the input type', () =>
  expectTypeOf(identity(1)).toEqualTypeOf<number>());

test('#02 => keeps a string', () =>
  expectTypeOf(identity('a')).toEqualTypeOf<string>());

test('#03 => keeps a boolean', () =>
  expectTypeOf(identity(true)).toEqualTypeOf<boolean>());

test('#04 => exposes the chosen return type', () =>
  expectTypeOf(identity<number, string>(1)).toEqualTypeOf<string>());

test('#05 => exposes a chosen object return type', () =>
  expectTypeOf(identity<{ a: 1 }, { b: 2 }>({ a: 1 })).toEqualTypeOf<{ b: 2 }>());

test('#06 => keeps an object type by default', () =>
  expectTypeOf(identity({ a: 1 })).toEqualTypeOf<{ a: number }>());

test('#07 => keeps undefined', () =>
  expectTypeOf(identity(undefined)).toEqualTypeOf<undefined>());
