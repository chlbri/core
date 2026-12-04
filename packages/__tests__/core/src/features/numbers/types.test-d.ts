import type { Digit, ToString } from '#core/features/numbers/types';

test('#01 => ToString converts a numeric literal', () =>
  expectTypeOf<ToString<42>>().toEqualTypeOf<'42'>());

test('#02 => ToString converts a string literal', () =>
  expectTypeOf<ToString<'ab'>>().toEqualTypeOf<'ab'>());

test('#03 => ToString keeps negative literals', () =>
  expectTypeOf<ToString<-7>>().toEqualTypeOf<'-7'>());

test('#04 => ToString converts a decimal literal', () =>
  expectTypeOf<ToString<3.5>>().toEqualTypeOf<'3.5'>());

test('#05 => ToString of a wide number', () =>
  expectTypeOf<ToString<number>>().toEqualTypeOf<`${number}`>());

test('#06 => Digit is the union of decimal digits', () =>
  expectTypeOf<Digit>().toEqualTypeOf<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9>());
