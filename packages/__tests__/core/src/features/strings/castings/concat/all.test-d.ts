import * as _castings from '@bemedev/core/lib/globals/castings';

const concatAll = _castings.strings.concat;

test('#01 => main concatenates with spaces', () =>
  expectTypeOf(concatAll('a', 'b', 'c')).toEqualTypeOf<'a b c'>());

test('#02 => main of no values is empty', () =>
  expectTypeOf(concatAll()).toEqualTypeOf<''>());

test('#03 => low returns string', () =>
  expectTypeOf(concatAll.low('a', 'b')).toEqualTypeOf<string>());

test('#04 => typed concatenates with a space', () =>
  expectTypeOf(concatAll.typed('a', 'b')).toEqualTypeOf<'a b'>());

test('#05 => withSeparator returns a string', () =>
  expectTypeOf(concatAll.withSeparator('-', 'a', 'b')).toEqualTypeOf<string>());

test('#06 => withSeparator typed returns a string', () =>
  expectTypeOf(
    concatAll.withSeparator.typed('-', 'a', 'b'),
  ).toEqualTypeOf<string>());

test('#07 => withSeparator low returns string', () =>
  expectTypeOf(concatAll.withSeparator.low('-', 'a', 'b')).toEqualTypeOf<string>());

test('#08 => withSeparator build binds the separator', () =>
  expectTypeOf(concatAll.withSeparator.build('-')('a', 'b')).toEqualTypeOf<'a-b'>());

test('#09 => number returns never', () =>
  expectTypeOf(concatAll.number('ab', 2)).toEqualTypeOf<never>());

test('#10 => number repeats with a separator', () =>
  expectTypeOf(concatAll.number('ab', 2, '-')).toEqualTypeOf<'ab-ab'>());

test('#11 => number char returns never', () =>
  expectTypeOf(concatAll.number.char('x', 3)).toEqualTypeOf<never>());

test('#12 => number low returns string', () =>
  expectTypeOf(concatAll.number.low(2, 3)).toEqualTypeOf<string>());

test('#13 => number typed returns never', () =>
  expectTypeOf(concatAll.number.typed('cd', 2)).toEqualTypeOf<never>());
