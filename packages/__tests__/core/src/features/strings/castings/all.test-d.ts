import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.strings;

test('#01 => main returns a string', () =>
  expectTypeOf(castings('abc')).toEqualTypeOf<string>());

test('#02 => forceCast yields a string', () =>
  expectTypeOf(castings.forceCast(42)).toEqualTypeOf<string>());

test('#03 => dynamic keeps the literal', () =>
  expectTypeOf(castings.dynamic('abc')).toEqualTypeOf<'abc'>());

test('#04 => is returns a boolean', () =>
  expectTypeOf(castings.is('a')).toEqualTypeOf<boolean>());

test('#05 => instance returns a String wrapper', () =>
  expectTypeOf(castings.instance(new String('x'))).toEqualTypeOf<String>());

test('#06 => type is the String constructor', () =>
  expectTypeOf(castings.type).toEqualTypeOf<StringConstructor>());

test('#07 => type coerces to string', () =>
  expectTypeOf(castings.type(42)).toEqualTypeOf<string>());

test('#08 => startsWith returns a boolean', () =>
  expectTypeOf(castings.startsWith('abc', 'a')).toEqualTypeOf<boolean>());

test('#09 => endsWith returns a boolean', () =>
  expectTypeOf(castings.endsWith('abc', 'c')).toEqualTypeOf<boolean>());

test('#10 => includes returns a boolean', () =>
  expectTypeOf(castings.includes('abc', 'b')).toEqualTypeOf<boolean>());

test('#11 => contains returns a boolean', () =>
  expectTypeOf(castings.contains('abc', 'b')).toEqualTypeOf<boolean>());

test('#12 => toLowerCase returns a lowercase literal', () =>
  expectTypeOf(castings.toLowerCase('ABC')).toEqualTypeOf<'abc'>());

test('#13 => toUpperCase returns an uppercase literal', () =>
  expectTypeOf(castings.toUpperCase('abc')).toEqualTypeOf<'ABC'>());

test('#14 => letters returns Letters', () =>
  expectTypeOf(castings.letters('a')).toEqualTypeOf<
    | 'a'
    | 'b'
    | 'c'
    | 'd'
    | 'e'
    | 'f'
    | 'g'
    | 'h'
    | 'i'
    | 'j'
    | 'k'
    | 'l'
    | 'm'
    | 'n'
    | 'o'
    | 'p'
    | 'q'
    | 'r'
    | 's'
    | 't'
    | 'u'
    | 'v'
    | 'w'
    | 'x'
    | 'y'
    | 'z'
    | 'A'
    | 'B'
    | 'C'
    | 'D'
    | 'E'
    | 'F'
    | 'G'
    | 'H'
    | 'I'
    | 'J'
    | 'K'
    | 'L'
    | 'M'
    | 'N'
    | 'O'
    | 'P'
    | 'Q'
    | 'R'
    | 'S'
    | 'T'
    | 'U'
    | 'V'
    | 'W'
    | 'X'
    | 'Y'
    | 'Z'
  >());

test('#15 => letters.is returns a boolean', () =>
  expectTypeOf(castings.letters.is('abc')).toEqualTypeOf<boolean>());

test('#16 => add wraps the literal', () =>
  expectTypeOf(castings.add('abc', '[', ']')).toEqualTypeOf<'[abc]'>());

test('#17 => join joins literals', () =>
  expectTypeOf(castings.join('-', 'a', 'b')).toEqualTypeOf<'a-b'>());

test('#18 => splitBy splits literals', () =>
  expectTypeOf(castings.splitBy('a.b')).toEqualTypeOf<['a', 'b']>());

test('#19 => DEFAULT_DELIMITER is a dot', () =>
  expectTypeOf(castings.DEFAULT_DELIMITER).toEqualTypeOf<'.'>());

test('#20 => length returns a number', () =>
  expectTypeOf(castings.length('abc')).toEqualTypeOf<number>());

test('#21 => concat concatenates with a space', () =>
  expectTypeOf(castings.concat('a', 'b')).toEqualTypeOf<'a b'>());

test('#22 => concat withSeparator returns a string', () =>
  expectTypeOf(
    castings.concat.withSeparator('-', 'a', 'b'),
  ).toEqualTypeOf<string>());

test('#23 => concat number returns never', () =>
  expectTypeOf(castings.concat.number('ab', 2)).toEqualTypeOf<never>());
