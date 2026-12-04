import type { Checker, Fn } from '@bemedev/core/lib/features/functions/types';
import type { Checker2 } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.functions;

test('#01 => call returns Fn', () => expectTypeOf(typings()).toEqualTypeOf<Fn>());

test('#02 => forceCast is generic', () =>
  expectTypeOf(typings.forceCast<[number], string>()).toEqualTypeOf<
    Fn<[number], string>
  >());

test('#03 => dynamic is generic', () =>
  expectTypeOf(typings.dynamic<[number], string>(1, 'a')).toEqualTypeOf<
    Fn<[number], string>
  >());

test('#04 => is true for Fn', () =>
  expectTypeOf(typings.is<Fn>()).toEqualTypeOf<true>());

test('#05 => is false otherwise', () =>
  expectTypeOf(typings.is<number>()).toEqualTypeOf<false>());

test('#06 => type is Fn', () => expectTypeOf(typings.type).toEqualTypeOf<Fn>());

test('#07 => checker is callable', () =>
  expectTypeOf(typings.checker()).toEqualTypeOf<Checker>());

test('#08 => checker byType', () =>
  expectTypeOf(typings.checker.byType<number>()).toEqualTypeOf<Checker2<number>>());

test('#09 => checker byType cast', () =>
  expectTypeOf(typings.checker.byType.cast<string>()).toEqualTypeOf<
    Checker2<string>
  >());
