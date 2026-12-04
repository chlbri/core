import type {
  Letters,
  LowerLetters,
  UpperLetters,
} from '#core/features/strings/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.strings;

test('#01 => main returns a string', () =>
  expectTypeOf(typings('abc')).toEqualTypeOf<string>());

test('#02 => main without an argument returns a string', () =>
  expectTypeOf(typings()).toEqualTypeOf<string>());

test('#03 => forceCast yields a string', () =>
  expectTypeOf(typings.forceCast(42)).toEqualTypeOf<string>());

test('#04 => dynamic keeps the literal', () =>
  expectTypeOf(typings.dynamic('abc')).toEqualTypeOf<'abc'>());

test('#05 => is returns true', () =>
  expectTypeOf(typings.is('a')).toEqualTypeOf<true>());

test('#06 => type is a string', () =>
  expectTypeOf(typings.type).toEqualTypeOf<string>());

test('#07 => add wraps the literal', () =>
  expectTypeOf(typings.add('abc', '[', ']')).toEqualTypeOf<'[abc]'>());

test('#08 => contains returns true on a match', () =>
  expectTypeOf(typings.contains('abc', 'b')).toEqualTypeOf<true>());

test('#09 => contains returns false without a match', () =>
  expectTypeOf(typings.contains('abc', 'x')).toEqualTypeOf<false>());

test('#10 => email yields the Email shape', () =>
  expectTypeOf(
    typings.email('a@b.c'),
  ).toEqualTypeOf<`${string}@${string}.${string}`>());

test('#11 => endsWith returns true on a match', () =>
  expectTypeOf(typings.endsWith('abc', 'bc')).toEqualTypeOf<true>());

test('#12 => endsWith returns false without a match', () =>
  expectTypeOf(typings.endsWith('abc', 'x')).toEqualTypeOf<false>());

test('#13 => getLength returns a number', () =>
  expectTypeOf(typings.getLength('abc')).toEqualTypeOf<number>());

test('#14 => includes returns true on a match', () =>
  expectTypeOf(typings.includes('abc', 'b')).toEqualTypeOf<true>());

test('#15 => includes returns false without a match', () =>
  expectTypeOf(typings.includes('abc', 'x')).toEqualTypeOf<false>());

test('#16 => instance returns a String wrapper', () =>
  expectTypeOf(typings.instance(new String('x'))).toEqualTypeOf<String>());

test('#17 => join joins literals', () =>
  expectTypeOf(typings.join('-', 'a', 'b')).toEqualTypeOf<'a-b'>());

test('#18 => letters returns Letters', () =>
  expectTypeOf(typings.letters('a')).toEqualTypeOf<Letters>());

test('#19 => letters.lower returns lowercase letters', () =>
  expectTypeOf(typings.letters.lower('a')).toEqualTypeOf<LowerLetters>());

test('#20 => letters.upper returns uppercase letters', () =>
  expectTypeOf(typings.letters.upper('A')).toEqualTypeOf<UpperLetters>());

test('#21 => letters.type is Letters', () =>
  expectTypeOf(typings.letters.type).toEqualTypeOf<Letters>());

test('#22 => splitBy splits literals', () =>
  expectTypeOf(typings.splitBy('a.b')).toEqualTypeOf<['a', 'b']>());

test('#23 => startsWith returns true on a match', () =>
  expectTypeOf(typings.startsWith('abc', 'ab')).toEqualTypeOf<true>());

test('#24 => startsWith returns false without a match', () =>
  expectTypeOf(typings.startsWith('abc', 'x')).toEqualTypeOf<false>());

test('#25 => toLowerCase lowercases the literal', () =>
  expectTypeOf(typings.toLowerCase('ABC')).toEqualTypeOf<'abc'>());

test('#26 => toUpperCase uppercases the literal', () =>
  expectTypeOf(typings.toUpperCase('abc')).toEqualTypeOf<'ABC'>());
