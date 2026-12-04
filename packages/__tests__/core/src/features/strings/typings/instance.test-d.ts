import * as _typings from '@bemedev/core/lib/globals/typings';

const instance = _typings.strings.instance;

test('#01 => main returns a String wrapper', () =>
  expectTypeOf(instance(new String('x'))).toEqualTypeOf<String>());

test('#02 => type is the String wrapper type', () =>
  expectTypeOf(instance.type).toEqualTypeOf<String>());

test('#03 => is returns true', () =>
  expectTypeOf(instance.is(new String('x'))).toEqualTypeOf<true>());

test('#04 => forceCast yields a String wrapper', () =>
  expectTypeOf(instance.forceCast('x')).toEqualTypeOf<String>());
