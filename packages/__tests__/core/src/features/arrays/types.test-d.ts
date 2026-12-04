import type {
  AnyArray,
  ExcludeArray,
  ExtractArray,
  IndexesOfArray,
  NArrayOmit,
  Permutations,
  RecursiveArrayOf,
  ReduceArray,
  ReduceArrayS,
  ReduceDeepArray,
  ReverseArray,
  RuA,
  ToArray,
  TupleOf,
  _NArrayOmit,
} from '#core/features/arrays/types';

describe('#01 => IndexesOfArray', () => {
  test('#01 => three-element tuple', () =>
    expectTypeOf<IndexesOfArray<['a', 'b', 'c']>>().toEqualTypeOf<0 | 1 | 2>());

  test('#02 => two-element tuple', () =>
    expectTypeOf<IndexesOfArray<[1, 2]>>().toEqualTypeOf<0 | 1>());

  test('#03 => empty tuple', () =>
    expectTypeOf<IndexesOfArray<[]>>().toEqualTypeOf<never>());
});

describe('#02 => TupleOf', () => {
  test('#01 => three strings', () =>
    expectTypeOf<TupleOf<string, 3>>().toEqualTypeOf<[string, string, string]>());

  test('#02 => two booleans', () =>
    expectTypeOf<TupleOf<boolean, 2>>().toEqualTypeOf<[boolean, boolean]>());

  test('#03 => zero elements', () =>
    expectTypeOf<TupleOf<number, 0>>().toEqualTypeOf<[]>());

  test('#04 => broad length yields an array', () =>
    expectTypeOf<TupleOf<string>>().toEqualTypeOf<string[]>());

  test('#05 => defaults yield any array', () =>
    expectTypeOf<TupleOf>().toEqualTypeOf<any[]>());
});

describe('#03 => ReverseArray', () => {
  test('#01 => reverses three literals', () =>
    expectTypeOf<ReverseArray<[1, 2, 3]>>().toEqualTypeOf<[3, 2, 1]>());

  test('#02 => reverses a one-element tuple', () =>
    expectTypeOf<ReverseArray<[string]>>().toEqualTypeOf<[string]>());

  test('#03 => keeps an empty tuple', () =>
    expectTypeOf<ReverseArray<[]>>().toEqualTypeOf<[]>());

  test('#04 => keeps a non-tuple array', () =>
    expectTypeOf<ReverseArray<number[]>>().toEqualTypeOf<number[]>());

  test('#05 => keeps a readonly tuple', () =>
    expectTypeOf<ReverseArray<readonly [1, 2]>>().toEqualTypeOf<readonly [1, 2]>());
});

test('#04 => RuA is a readonly unknown array', () =>
  expectTypeOf<RuA>().toEqualTypeOf<readonly unknown[]>());

describe('#05 => AnyArray', () => {
  test('#01 => is a mutable or readonly unknown array', () =>
    expectTypeOf<AnyArray>().toEqualTypeOf<ReadonlyArray<unknown> | unknown[]>());

  test('#02 => wraps a string element type', () =>
    expectTypeOf<AnyArray<string>>().toEqualTypeOf<
      ReadonlyArray<string> | string[]
    >());

  test('#03 => wraps a number element type', () =>
    expectTypeOf<AnyArray<number>>().toEqualTypeOf<
      ReadonlyArray<number> | number[]
    >());
});

describe('#06 => _NArrayOmit', () => {
  test('#01 => omits a key from a single element', () =>
    expectTypeOf<_NArrayOmit<[{ a: 1; b: 2 }], 'a'>>().toEqualTypeOf<{ b: 2 }>());

  test('#02 => omits a key from a union of elements', () =>
    expectTypeOf<_NArrayOmit<[{ a: 1; b: 2 }, { a: 3; c: 4 }], 'a'>>().toEqualTypeOf<
      { b: 2 } | { c: 4 }
    >());

  test('#03 => keeps every key with the default', () =>
    expectTypeOf<_NArrayOmit<[{ a: 1 }]>>().toEqualTypeOf<{ a: 1 }>());
});

describe('#07 => NArrayOmit', () => {
  test('#01 => omits a key from a single element', () =>
    expectTypeOf<NArrayOmit<[{ a: 1; b: 2 }], 'a'>>().toEqualTypeOf<[{ b: 2 }]>());

  test('#02 => keeps every key with the default', () =>
    expectTypeOf<NArrayOmit<[{ a: 1 }]>>().toEqualTypeOf<[{ a: 1 }]>());
});

describe('#08 => ExtractArray', () => {
  test('#01 => keeps the matching elements', () =>
    expectTypeOf<ExtractArray<[1, 2, 'a', 3], number>>().toEqualTypeOf<[1, 2, 3]>());

  test('#02 => keeps a string element', () =>
    expectTypeOf<ExtractArray<[1, 'a'], string>>().toEqualTypeOf<['a']>());

  test('#03 => returns an empty tuple without match', () =>
    expectTypeOf<ExtractArray<[1, 2], string>>().toEqualTypeOf<[]>());

  test('#04 => returns an empty tuple for a non-tuple array', () =>
    expectTypeOf<ExtractArray<number[], number>>().toEqualTypeOf<[]>());
});

describe('#09 => ExcludeArray', () => {
  test('#01 => removes the matching elements', () =>
    expectTypeOf<ExcludeArray<[1, 2, 'a', 3], number>>().toEqualTypeOf<['a']>());

  test('#02 => removes a string element', () =>
    expectTypeOf<ExcludeArray<[1, 'a'], string>>().toEqualTypeOf<[1]>());

  test('#03 => keeps everything without match', () =>
    expectTypeOf<ExcludeArray<[1, 2], string>>().toEqualTypeOf<[1, 2]>());

  test('#04 => returns an empty tuple for a non-tuple array', () =>
    expectTypeOf<ExcludeArray<number[], number>>().toEqualTypeOf<[]>());
});

describe('#10 => ReduceArray', () => {
  test('#01 => extracts an array element type', () =>
    expectTypeOf<ReduceArray<string[]>>().toEqualTypeOf<string>());

  test('#02 => extracts a tuple element union', () =>
    expectTypeOf<ReduceArray<[1, 2, 3]>>().toEqualTypeOf<1 | 2 | 3>());

  test('#03 => keeps a non-array type', () =>
    expectTypeOf<ReduceArray<string>>().toEqualTypeOf<string>());

  test('#04 => extracts a readonly array element type', () =>
    expectTypeOf<ReduceArray<readonly number[]>>().toEqualTypeOf<number>());
});

describe('#11 => ReduceArrayS', () => {
  test('#01 => extracts an array element type', () =>
    expectTypeOf<ReduceArrayS<string[]>>().toEqualTypeOf<string>());

  test('#02 => extracts the first tuple element', () =>
    expectTypeOf<ReduceArrayS<[1, 2, 3]>>().toEqualTypeOf<1>());

  test('#03 => keeps a non-array type', () =>
    expectTypeOf<ReduceArrayS<string>>().toEqualTypeOf<string>());

  test('#04 => extracts a one-element tuple type', () =>
    expectTypeOf<ReduceArrayS<[boolean]>>().toEqualTypeOf<boolean>());
});

describe('#12 => ReduceDeepArray', () => {
  test('#01 => unwraps three nested arrays', () =>
    expectTypeOf<ReduceDeepArray<number[][][]>>().toEqualTypeOf<number>());

  test('#02 => unwraps one array', () =>
    expectTypeOf<ReduceDeepArray<string[]>>().toEqualTypeOf<string>());

  test('#03 => keeps a non-array type', () =>
    expectTypeOf<ReduceDeepArray<boolean>>().toEqualTypeOf<boolean>());

  test('#04 => unwraps a nested tuple array', () =>
    expectTypeOf<ReduceDeepArray<[1, 2][]>>().toEqualTypeOf<1 | 2>());
});

describe('#13 => ToArray', () => {
  test('#01 => wraps a string type', () =>
    expectTypeOf<ToArray<string>>().toEqualTypeOf<
      ReadonlyArray<string> | string[]
    >());

  test('#02 => keeps a mutable array', () =>
    expectTypeOf<ToArray<string[]>>().toEqualTypeOf<string[]>());

  test('#03 => keeps a tuple', () =>
    expectTypeOf<ToArray<[1, 2]>>().toEqualTypeOf<[1, 2]>());

  test('#04 => keeps a readonly array', () =>
    expectTypeOf<ToArray<readonly number[]>>().toEqualTypeOf<readonly number[]>());
});

describe('#14 => RecursiveArrayOf', () => {
  test('#01 => accepts numbers at any depth', () =>
    expectTypeOf<RecursiveArrayOf<number>>().toEqualTypeOf<
      | Array<number | RecursiveArrayOf<number>>
      | ReadonlyArray<number | RecursiveArrayOf<number>>
    >());

  test('#02 => accepts strings at any depth', () =>
    expectTypeOf<RecursiveArrayOf<string>>().toEqualTypeOf<
      | Array<string | RecursiveArrayOf<string>>
      | ReadonlyArray<string | RecursiveArrayOf<string>>
    >());
});

describe('#15 => Permutations', () => {
  test('#01 => two elements', () =>
    expectTypeOf<Permutations<[1, 2]>>().toEqualTypeOf<[1, 2] | [2, 1]>());

  test('#02 => one element', () =>
    expectTypeOf<Permutations<[1]>>().toEqualTypeOf<[1]>());

  test('#03 => empty tuple', () =>
    expectTypeOf<Permutations<[]>>().toEqualTypeOf<never>());

  test('#04 => three elements', () =>
    expectTypeOf<Permutations<[1, 2, 3]>>().toEqualTypeOf<
      [1, 2, 3] | [1, 3, 2] | [2, 1, 3] | [2, 3, 1] | [3, 1, 2] | [3, 2, 1]
    >());
});
