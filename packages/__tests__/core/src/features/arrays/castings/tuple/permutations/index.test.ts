import permutations from '#core/features/arrays/castings/tuple/permutations/index';

describe('#01 => permutations', () => {
  test('#01 => returns the two permutations of two values', () =>
    expect(permutations(1, 2)).toEqual([
      [1, 2],
      [2, 1],
    ]));

  test('#02 => returns the single permutation of one value', () =>
    expect(permutations(42)).toEqual([[42]]));

  test('#03 => returns an empty array for no values', () =>
    expect(permutations()).toEqual([]));

  test('#04 => returns six permutations of three values', () =>
    expect(permutations(1, 2, 3)).toHaveLength(6));

  test('#05 => keeps duplicate values as distinct positions', () =>
    expect(permutations(1, 1)).toHaveLength(2));

  test('#06 => permutes strings', () =>
    expect(permutations('a', 'b')).toEqual([
      ['a', 'b'],
      ['b', 'a'],
    ]));
});
