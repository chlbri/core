import { _unknown } from '#utils/_unknown';

test('#01 => casts a value to a number', () =>
  expectTypeOf(_unknown<number>('a')).toEqualTypeOf<number>());

test('#02 => casts a value to a string', () =>
  expectTypeOf(_unknown<string>(1)).toEqualTypeOf<string>());

test('#03 => casts a value to an object', () =>
  expectTypeOf(_unknown<{ a: 1 }>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());

test('#04 => defaults to unknown', () =>
  expectTypeOf(_unknown()).toEqualTypeOf<unknown>());

test('#05 => casts a value to null', () =>
  expectTypeOf(_unknown<null>('x')).toEqualTypeOf<null>());

test('#06 => casts a value to never', () =>
  expectTypeOf(_unknown<never>('x')).toEqualTypeOf<never>());
