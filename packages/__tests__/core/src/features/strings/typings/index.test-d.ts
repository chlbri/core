import * as _typings from '@bemedev/core/lib/globals/typings';

const index = _typings.strings;

test('#01 => main returns a string', () =>
  expectTypeOf(index('abc')).toEqualTypeOf<string>());

test('#02 => main without an argument returns a string', () =>
  expectTypeOf(index()).toEqualTypeOf<string>());

test('#03 => type is a string', () =>
  expectTypeOf(index.type).toEqualTypeOf<string>());

test('#04 => is returns true', () =>
  expectTypeOf(index.is('a')).toEqualTypeOf<true>());

test('#05 => dynamic keeps the literal', () =>
  expectTypeOf(index.dynamic('a')).toEqualTypeOf<'a'>());
