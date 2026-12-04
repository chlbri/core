import { pathToDotNotation } from '#scripts/utils';

test('#01 => accepts a string file path', () =>
  expectTypeOf(pathToDotNotation).parameter(0).toEqualTypeOf<string>());

test('#02 => returns a string', () =>
  expectTypeOf(pathToDotNotation('a/b.ts')).toEqualTypeOf<string>());
