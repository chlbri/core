import type { Fn } from '#core/features/functions/types';
import typings from '#core/features/functions/typings/index';

test('#01 => call returns Fn', () => expectTypeOf(typings()).toEqualTypeOf<Fn>());

test('#02 => forceCast returns Fn', () =>
  expectTypeOf(typings.forceCast()).toEqualTypeOf<Fn>());

test('#03 => dynamic returns the subtype', () => {
  const fn = () => 1;
  expectTypeOf(typings.dynamic(fn)).toEqualTypeOf<Fn<[], () => number>>();
});

test('#04 => is true for Fn', () =>
  expectTypeOf(typings.is<Fn>()).toEqualTypeOf<true>());

test('#05 => is false otherwise', () =>
  expectTypeOf(typings.is<number>()).toEqualTypeOf<false>());

test('#06 => type is Fn', () => expectTypeOf(typings.type).toEqualTypeOf<Fn>());
