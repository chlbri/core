import type { Digit } from '@bemedev/core/lib/features/numbers/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.numbers;

test('#01 => main call returns a number', () =>
  expectTypeOf(typings(1)).toEqualTypeOf<number>());

test('#02 => forceCast returns a number', () =>
  expectTypeOf(typings.forceCast('a')).toEqualTypeOf<number>());

test('#03 => dynamic keeps a number literal', () =>
  expectTypeOf(typings.dynamic(1)).toEqualTypeOf<1>());

test('#04 => is is true for a number', () =>
  expectTypeOf(typings.is(1)).toEqualTypeOf<true>());

test('#05 => is is false for a string', () =>
  expectTypeOf(typings.is('a')).toEqualTypeOf<false>());

test('#06 => type is a number', () =>
  expectTypeOf(typings.type).toEqualTypeOf<number>());

test('#07 => getString converts a number', () =>
  expectTypeOf(typings.getString(42)).toEqualTypeOf<'42'>());

test('#08 => digit returns a Digit', () =>
  expectTypeOf(typings.digit(5)).toEqualTypeOf<Digit>());

test('#09 => digit is is false for a number', () =>
  expectTypeOf(typings.digit.is(5)).toEqualTypeOf<false>());

test('#10 => digit is is false for ten', () =>
  expectTypeOf(typings.digit.is(10)).toEqualTypeOf<false>());

test('#11 => ZERO returns the literal 0', () =>
  expectTypeOf(typings.ZERO()).toEqualTypeOf<0>());

test('#12 => ONE returns the literal 1', () =>
  expectTypeOf(typings.ONE()).toEqualTypeOf<1>());

test('#13 => MINUS_1 returns the literal -1', () =>
  expectTypeOf(typings.MINUS_1()).toEqualTypeOf<-1>());

test('#14 => bigint returns a bigint', () =>
  expectTypeOf(typings.bigint(1n)).toEqualTypeOf<bigint>());

test('#15 => bigint is is true for a bigint', () =>
  expectTypeOf(typings.bigint.is(1n)).toEqualTypeOf<true>());
