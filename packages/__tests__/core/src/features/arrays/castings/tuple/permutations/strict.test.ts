import permutations from '#core/features/arrays/castings/tuple/permutations/index';
import strict from '#core/features/arrays/castings/tuple/permutations/strict';

describe('#01 => strict permutations', () => {
  test('#01 => returns the two permutations of two values', () =>
    expect(strict(1, 2)).toEqual([
      [1, 2],
      [2, 1],
    ]));

  test('#02 => returns the single permutation of one value', () =>
    expect(strict(42)).toEqual([[42]]));

  test('#03 => returns an empty array for no values', () =>
    expect(strict()).toEqual([]));

  test('#04 => returns six permutations of three values', () =>
    expect(strict(1, 2, 3)).toHaveLength(6));

  test('#05 => matches the base generator output', () =>
    expect(strict(1, 2, 3)).toEqual(permutations(1, 2, 3)));
});
