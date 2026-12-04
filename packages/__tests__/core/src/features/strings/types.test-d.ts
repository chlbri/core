import type {
  AddString,
  ArrayS,
  Email,
  ExactLength,
  ExtractS,
  InRangeExclusive,
  InRangeInclusive,
  JoinString,
  Letters,
  LowerLetters,
  MaxLength,
  MaxOrEqualLength,
  MinLength,
  MinOrEqualLength,
  PossibleString,
  SplitStringBy,
  StringCompare,
  StringCompareWith,
  StringContains,
  StringEndWith,
  StringLength,
  StringStartWith,
  UpperLetters,
} from '#core/features/strings/types';

test('#01 => PossibleString is the interpolation union', () =>
  expectTypeOf<PossibleString>().toEqualTypeOf<
    string | number | bigint | boolean | null | undefined
  >());

test('#02 => ArrayS is a mutable or readonly array', () =>
  expectTypeOf<ArrayS>().toEqualTypeOf<
    ReadonlyArray<PossibleString> | PossibleString[]
  >());

test('#03 => LowerLetters is a through z', () =>
  expectTypeOf<LowerLetters>().toEqualTypeOf<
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
  >());

test('#04 => UpperLetters is A through Z', () =>
  expectTypeOf<UpperLetters>().toEqualTypeOf<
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

test('#05 => Letters combines both cases', () =>
  expectTypeOf<Letters>().toEqualTypeOf<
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

test('#06 => Email is an at and a dot shape', () =>
  expectTypeOf<Email>().toEqualTypeOf<`${string}@${string}.${string}`>());

test('#07 => JoinString of the empty tuple is empty', () =>
  expectTypeOf<JoinString<[]>>().toEqualTypeOf<''>());

test('#08 => JoinString of one value is that value', () =>
  expectTypeOf<JoinString<['a']>>().toEqualTypeOf<'a'>());

test('#09 => JoinString defaults to a space', () =>
  expectTypeOf<JoinString<['a', 'b']>>().toEqualTypeOf<'a b'>());

test('#10 => JoinString accepts a custom separator', () =>
  expectTypeOf<JoinString<['a', 'b'], '-'>>().toEqualTypeOf<'a-b'>());

test('#11 => JoinString joins three values', () =>
  expectTypeOf<JoinString<['a', 'b', 'c'], ','>>().toEqualTypeOf<'a,b,c'>());

test('#12 => JoinString stringifies numbers', () =>
  expectTypeOf<JoinString<[1, 2], '-'>>().toEqualTypeOf<'1-2'>());

test('#13 => JoinString of a generic array is string', () =>
  expectTypeOf<JoinString<string[]>>().toEqualTypeOf<string>());

test('#14 => JoinString of a readonly tuple is string', () =>
  expectTypeOf<JoinString<readonly ['a', 'b']>>().toEqualTypeOf<string>());

test('#15 => AddString wraps between prefix and suffix', () =>
  expectTypeOf<AddString<'abc', '[', ']'>>().toEqualTypeOf<'[abc]'>());

test('#16 => AddString defaults to no wrapping', () =>
  expectTypeOf<AddString<'abc'>>().toEqualTypeOf<'abc'>());

test('#17 => AddString prepends only', () =>
  expectTypeOf<AddString<'abc', '['>>().toEqualTypeOf<'[abc'>());

test('#18 => StringEndWith matches a suffix', () =>
  expectTypeOf<StringEndWith<'abc', 'bc'>>().toEqualTypeOf<{
    response: true;
    full: 'abc';
    prev: 'a';
  }>());

test('#19 => StringEndWith rejects another suffix', () =>
  expectTypeOf<StringEndWith<'abc', 'x'>>().toEqualTypeOf<{
    response: false;
    full: 'abc';
    prev: 'abc';
  }>());

test('#20 => StringStartWith matches a prefix', () =>
  expectTypeOf<StringStartWith<'abc', 'ab'>>().toEqualTypeOf<{
    response: true;
    full: 'abc';
    next: 'c';
  }>());

test('#21 => StringStartWith rejects another prefix', () =>
  expectTypeOf<StringStartWith<'abc', 'x'>>().toEqualTypeOf<{
    response: false;
    full: 'abc';
    next: 'abc';
  }>());

test('#22 => StringContains matches a substring', () =>
  expectTypeOf<StringContains<'abc', 'b'>>().toEqualTypeOf<{
    response: true;
    full: 'abc';
    prev: 'a';
    next: 'c';
  }>());

test('#23 => StringContains rejects a substring', () =>
  expectTypeOf<StringContains<'abc', 'x'>>().toEqualTypeOf<{
    response: false;
    full: 'abc';
    prev: string;
    next: string;
  }>());

test('#24 => SplitStringBy splits on a dot by default', () =>
  expectTypeOf<SplitStringBy<'a.b.c'>>().toEqualTypeOf<['a', 'b', 'c']>());

test('#25 => SplitStringBy splits on a custom separator', () =>
  expectTypeOf<SplitStringBy<'a-b', '-'>>().toEqualTypeOf<['a', 'b']>());

test('#26 => SplitStringBy of string is string array', () =>
  expectTypeOf<SplitStringBy<string>>().toEqualTypeOf<string[]>());

test('#27 => SplitStringBy of empty is the empty tuple', () =>
  expectTypeOf<SplitStringBy<''>>().toEqualTypeOf<[]>());

test('#28 => SplitStringBy keeps a string without separator', () =>
  expectTypeOf<SplitStringBy<'abc'>>().toEqualTypeOf<['abc']>());

test('#29 => ExtractS keeps string members', () =>
  expectTypeOf<ExtractS<'a' | 1 | 'b'>>().toEqualTypeOf<'a' | 'b'>());

test('#30 => ExtractS of numbers is never', () =>
  expectTypeOf<ExtractS<1 | 2>>().toEqualTypeOf<never>());

test('#31 => StringLength counts the characters', () =>
  expectTypeOf<StringLength<'abc'>>().toEqualTypeOf<3>());

test('#32 => StringLength of empty is zero', () =>
  expectTypeOf<StringLength<''>>().toEqualTypeOf<0>());

test('#33 => StringCompare returns -1 when smaller', () =>
  expectTypeOf<StringCompare<1, 2>>().toEqualTypeOf<-1>());

test('#34 => StringCompare returns 0 when equal', () =>
  expectTypeOf<StringCompare<2, 2>>().toEqualTypeOf<0>());

test('#35 => StringCompare returns 1 when greater', () =>
  expectTypeOf<StringCompare<3, 2>>().toEqualTypeOf<1>());

test('#36 => StringCompareWith compares lengths', () =>
  expectTypeOf<StringCompareWith<'a', 'ab'>>().toEqualTypeOf<-1>());

test('#37 => StringCompareWith detects equality', () =>
  expectTypeOf<StringCompareWith<'ab', 'ab'>>().toEqualTypeOf<0>());

test('#38 => StringCompareWith detects a greater length', () =>
  expectTypeOf<StringCompareWith<'abc', 'a'>>().toEqualTypeOf<1>());

test('#39 => ExactLength keeps the value', () =>
  expectTypeOf<ExactLength<2, 'ab'>>().toEqualTypeOf<'ab'>());

test('#40 => ExactLength rejects a mismatch', () =>
  expectTypeOf<ExactLength<2, 'abc'>>().toEqualTypeOf<never>());

test('#41 => MaxLength keeps a shorter value', () =>
  expectTypeOf<MaxLength<3, 'ab'>>().toEqualTypeOf<'ab'>());

test('#42 => MaxLength rejects an equal value', () =>
  expectTypeOf<MaxLength<2, 'ab'>>().toEqualTypeOf<never>());

test('#43 => MaxOrEqualLength keeps an equal value', () =>
  expectTypeOf<MaxOrEqualLength<2, 'ab'>>().toEqualTypeOf<'ab'>());

test('#44 => MaxOrEqualLength keeps a shorter value', () =>
  expectTypeOf<MaxOrEqualLength<3, 'ab'>>().toEqualTypeOf<'ab'>());

test('#45 => MaxOrEqualLength rejects a longer value', () =>
  expectTypeOf<MaxOrEqualLength<1, 'ab'>>().toEqualTypeOf<never>());

test('#46 => MinLength keeps a longer value', () =>
  expectTypeOf<MinLength<1, 'ab'>>().toEqualTypeOf<'ab'>());

test('#47 => MinLength rejects an equal value', () =>
  expectTypeOf<MinLength<2, 'ab'>>().toEqualTypeOf<never>());

test('#48 => MinOrEqualLength keeps an equal value', () =>
  expectTypeOf<MinOrEqualLength<2, 'ab'>>().toEqualTypeOf<'ab'>());

test('#49 => MinOrEqualLength keeps a longer value', () =>
  expectTypeOf<MinOrEqualLength<1, 'ab'>>().toEqualTypeOf<'ab'>());

test('#50 => MinOrEqualLength rejects a shorter value', () =>
  expectTypeOf<MinOrEqualLength<3, 'ab'>>().toEqualTypeOf<never>());

test('#51 => InRangeExclusive keeps an inside value', () =>
  expectTypeOf<InRangeExclusive<1, 3, 'ab'>>().toEqualTypeOf<'ab'>());

test('#52 => InRangeExclusive rejects the lower bound', () =>
  expectTypeOf<InRangeExclusive<2, 3, 'ab'>>().toEqualTypeOf<never>());

test('#53 => InRangeExclusive rejects the upper bound', () =>
  expectTypeOf<InRangeExclusive<1, 2, 'ab'>>().toEqualTypeOf<never>());

test('#54 => InRangeInclusive keeps both bounds', () =>
  expectTypeOf<InRangeInclusive<2, 2, 'ab'>>().toEqualTypeOf<'ab'>());

test('#55 => InRangeInclusive keeps an inside value', () =>
  expectTypeOf<InRangeInclusive<1, 3, 'ab'>>().toEqualTypeOf<'ab'>());

test('#56 => InRangeInclusive rejects above the range', () =>
  expectTypeOf<InRangeInclusive<3, 3, 'ab'>>().toEqualTypeOf<never>());
