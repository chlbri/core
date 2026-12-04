import { pathToDotNotation } from '#scripts/utils';

describe('#01 => pathToDotNotation', () => {
  test('#01 => converts a nested TypeScript path', () =>
    expect(pathToDotNotation('features/arrays/castings/all.ts')).toBe(
      'features.arrays.castings.all',
    ));

  test('#02 => keeps a path without extension intact', () =>
    expect(pathToDotNotation('features/arrays/all')).toBe('features.arrays.all'));

  test('#03 => removes only the trailing ".ts" extension', () =>
    expect(pathToDotNotation('features/a.ts/b.ts')).toBe('features.a.ts.b'));

  test('#04 => keeps inner ".ts" fragments untouched', () =>
    expect(pathToDotNotation('a.ts.bak')).toBe('a.ts.bak'));

  test('#05 => converts a single segment', () =>
    expect(pathToDotNotation('index.ts')).toBe('index'));

  test('#06 => returns an empty string for an empty input', () =>
    expect(pathToDotNotation('')).toBe(''));

  test('#07 => replaces every slash with a dot', () =>
    expect(pathToDotNotation('a/b/c/d')).toBe('a.b.c.d'));
});
